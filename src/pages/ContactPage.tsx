import { FormEvent, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, INTEREST_AREAS } from '@/src/data/wcrData';
import { Reveal } from '@/src/components/Reveal';

interface LocationState {
  areaOfInterest?: string;
  projectContext?: string;
}

interface FormValues {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  areaOfInterest: string;
  projectDescription: string;
}

export function ContactPage() {
  const location = useLocation();
  const state = (location.state as LocationState | null) ?? null;

  const initialArea =
    state?.areaOfInterest && INTEREST_AREAS.includes(state.areaOfInterest)
      ? state.areaOfInterest
      : state?.areaOfInterest
        ? INTEREST_AREAS[0]
        : '';

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    areaOfInterest: initialArea,
    projectDescription: state?.projectContext ? `${state.projectContext}\n\n` : '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const updateField = (key: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const validateClient = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (values.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (values.organization.trim().length < 2) {
      errs.organization = 'Please enter your organization or institution.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }
    if (
      values.phone.trim() &&
      !/^[+0-9()\s-]{7,24}$/.test(values.phone.trim())
    ) {
      errs.phone = 'Please provide a valid telephone number.';
    }
    if (!values.areaOfInterest) {
      errs.areaOfInterest = 'Please select an area of interest.';
    }
    if (values.projectDescription.trim().length < 20) {
      errs.projectDescription =
        'Please share at least 20 characters describing your research brief.';
    }
    return errs;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validateClient();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setSubmitError('Please review the highlighted fields before submitting.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setFieldErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        setSubmitError(
          payload.message ||
            'Unable to submit your inquiry right now. Please email info@worldclassresearch.co.ke.'
        );
        return;
      }

      setConfirmation({
        referenceId: payload.referenceId,
        message: payload.message,
      });
      setValues({
        fullName: '',
        organization: '',
        email: '',
        phone: '',
        areaOfInterest: '',
        projectDescription: '',
      });
    } catch {
      setSubmitError(
        'Connection error while submitting your inquiry. Please email info@worldclassresearch.co.ke directly or call +254 722 810 034.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#102B49] wcr-hero-grid text-white py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#9CCB45] mb-3">Contact Us</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
            Start a conversation with World-Class Research.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            We welcome inquiries from institutional clients, NGOs, development
            partners, foundations, and private-sector organizations across
            Africa and internationally.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form Column */}
            <Reveal className="lg:col-span-7">
              <div className="p-7 sm:p-10 rounded-3xl bg-[#F7FAFC] border border-[#DCE6EE] shadow-[0_18px_44px_-24px_rgba(16,43,73,0.14)]">
                <h2 className="text-2xl font-bold text-[#102B49]">
                  Project Inquiry &amp; Consultation Form
                </h2>
                <p className="mt-2 text-sm text-[#516274]">
                  Share brief details of your assignment. All submissions are
                  validated and stored by our inquiry server with a unique
                  reference ID.
                </p>

                {confirmation ? (
                  <div
                    role="status"
                    className="mt-8 p-6 bg-white border border-[#9CCB45] space-y-3"
                  >
                    <div className="flex items-center gap-2.5 text-[#567919] font-bold">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>Inquiry Recorded</span>
                    </div>
                    <p className="text-sm text-[#172638] leading-relaxed">
                      {confirmation.message}
                    </p>
                    <p className="text-xs font-mono text-[#516274]">
                      Reference ID:{' '}
                      <strong className="text-[#102B49]">
                        {confirmation.referenceId}
                      </strong>
                    </p>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="mt-2 text-sm font-semibold text-[#247EAD] hover:text-[#102B49] transition-colors"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                    {submitError && (
                      <div
                        role="alert"
                        className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
                      >
                        <AlertCircle
                          className="w-4 h-4 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-semibold text-[#102B49] mb-1.5"
                        >
                          Full name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={values.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          aria-invalid={Boolean(fieldErrors.fullName)}
                          className={`w-full px-3.5 py-2.5 bg-white border rounded-[4px] text-sm text-[#172638] focus:outline-none focus:ring-2 focus:ring-[#247EAD] ${
                            fieldErrors.fullName
                              ? 'border-red-400'
                              : 'border-[#CBD8E3]'
                          }`}
                          placeholder="e.g. Dr. Amina Ochieng"
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1 text-xs text-red-700">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="block text-sm font-semibold text-[#102B49] mb-1.5"
                        >
                          Organization <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          required
                          autoComplete="organization"
                          value={values.organization}
                          onChange={(e) =>
                            updateField('organization', e.target.value)
                          }
                          aria-invalid={Boolean(fieldErrors.organization)}
                          className={`w-full px-3.5 py-2.5 bg-white border rounded-[4px] text-sm text-[#172638] focus:outline-none focus:ring-2 focus:ring-[#247EAD] ${
                            fieldErrors.organization
                              ? 'border-red-400'
                              : 'border-[#CBD8E3]'
                          }`}
                          placeholder="Institution, NGO, or company"
                        />
                        {fieldErrors.organization && (
                          <p className="mt-1 text-xs text-red-700">
                            {fieldErrors.organization}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-[#102B49] mb-1.5"
                        >
                          Email address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          aria-invalid={Boolean(fieldErrors.email)}
                          className={`w-full px-3.5 py-2.5 bg-white border rounded-[4px] text-sm text-[#172638] focus:outline-none focus:ring-2 focus:ring-[#247EAD] ${
                            fieldErrors.email
                              ? 'border-red-400'
                              : 'border-[#CBD8E3]'
                          }`}
                          placeholder="name@organization.org"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 text-xs text-red-700">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-semibold text-[#102B49] mb-1.5"
                        >
                          Phone number
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={values.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          aria-invalid={Boolean(fieldErrors.phone)}
                          className={`w-full px-3.5 py-2.5 bg-white border rounded-[4px] text-sm text-[#172638] focus:outline-none focus:ring-2 focus:ring-[#247EAD] ${
                            fieldErrors.phone
                              ? 'border-red-400'
                              : 'border-[#CBD8E3]'
                          }`}
                          placeholder="+254 700 000 000"
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1 text-xs text-red-700">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="areaOfInterest"
                        className="block text-sm font-semibold text-[#102B49] mb-1.5"
                      >
                        Area of interest <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="areaOfInterest"
                        name="areaOfInterest"
                        required
                        value={values.areaOfInterest}
                        onChange={(e) =>
                          updateField('areaOfInterest', e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.areaOfInterest)}
                        className={`w-full px-3.5 py-2.5 bg-white border rounded-[4px] text-sm text-[#172638] focus:outline-none focus:ring-2 focus:ring-[#247EAD] ${
                          fieldErrors.areaOfInterest
                            ? 'border-red-400'
                            : 'border-[#CBD8E3]'
                        }`}
                      >
                        <option value="">Select a service area</option>
                        {INTEREST_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.areaOfInterest && (
                        <p className="mt-1 text-xs text-red-700">
                          {fieldErrors.areaOfInterest}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectDescription"
                        className="block text-sm font-semibold text-[#102B49] mb-1.5"
                      >
                        Project description <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="projectDescription"
                        name="projectDescription"
                        required
                        rows={5}
                        value={values.projectDescription}
                        onChange={(e) =>
                          updateField('projectDescription', e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.projectDescription)}
                        className={`w-full px-3.5 py-2.5 bg-white border rounded-[4px] text-sm text-[#172638] focus:outline-none focus:ring-2 focus:ring-[#247EAD] resize-y ${
                          fieldErrors.projectDescription
                            ? 'border-red-400'
                            : 'border-[#CBD8E3]'
                        }`}
                        placeholder="Briefly describe your research objectives, target countries or counties, preferred methodology, and expected timeline."
                      />
                      {fieldErrors.projectDescription && (
                        <p className="mt-1 text-xs text-red-700">
                          {fieldErrors.projectDescription}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="wcr-btn-primary px-6 py-3.5 text-sm disabled:opacity-60 whitespace-nowrap"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>{submitting ? 'Submitting Inquiry…' : 'Submit Inquiry'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Contact Info Cards */}
            <Reveal delay={0.1} className="lg:col-span-5 space-y-4">
              <div className="wcr-card p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#247EAD] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#102B49]">
                      Nairobi Headquarters
                    </h3>
                    <p className="mt-1.5 text-sm text-[#516274] leading-relaxed">
                      {COMPANY_INFO.name}
                      <br />
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="wcr-card p-6">
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#247EAD] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#102B49]">
                      Telephone
                    </h3>
                    <div className="mt-1.5 flex flex-col space-y-1 text-sm text-[#516274] tabular-nums">
                      {COMPANY_INFO.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="hover:text-[#102B49] transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="wcr-card p-6">
                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-5 h-5 text-[#247EAD] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#102B49]">
                      Email &amp; Web
                    </h3>
                    <div className="mt-1.5 space-y-1.5 text-sm text-[#516274]">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="block hover:text-[#102B49] transition-colors break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      <a
                        href={`https://${COMPANY_INFO.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[#102B49] transition-colors"
                      >
                        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{COMPANY_INFO.website}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#102B49] wcr-hero-grid text-white">
                <p className="text-xs font-medium text-[#9CCB45]">
                  Legal Registration
                </p>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  Registered under the Registrar of Companies, Kenya (No.{' '}
                  {COMPANY_INFO.registrationNumber}). Authorized by NACOSTI and
                  registered with the Office of the Data Protection Commissioner
                  (ODPC).
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Nairobi Location Map */}
      <section className="py-16 sm:py-20 bg-[#F2F7FA] border-t border-[#DCE6EE]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-semibold text-[#247EAD]">
                Office Location
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#102B49]">
                Castan Centre, off Ngong Road, Nairobi
              </h2>
            </div>
            <a
              href="https://www.openstreetmap.org/?mlat=-1.2986&mlon=36.7745#map=14/-1.2986/36.7745"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102B49] hover:text-[#247EAD] transition-colors"
            >
              <span>Open in OpenStreetMap</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <div className="w-full h-[360px] rounded-3xl bg-white border border-[#DCE6EE] overflow-hidden shadow-[0_18px_44px_-24px_rgba(16,43,73,0.16)]">
            <iframe
              title="Map showing Nairobi office area near Ngong Road"
              src="https://www.openstreetmap.org/export/embed.html?bbox=36.7420%2C-1.3180%2C36.8200%2C-1.2780&layer=mapnik&marker=-1.2986%2C36.7745"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
          <p className="mt-3 text-xs text-[#516274]">
            Map displays the Ngong Road corridor in Nairobi, Kenya. Confirm exact
            building entrance directions with WCR prior to visiting Castan Centre,
            Wambiri Road.
          </p>
        </div>
      </section>
    </div>
  );
}
