import { useMemo, useState } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import worldAtlas from 'world-atlas/countries-110m.json';
import { REACH_COUNTRIES, type CountryReach } from '@/src/data/wcrData';
import { MapPin } from 'lucide-react';

/** Complete set of ISO 3166-1 numeric codes for African sovereign nations & territories in 110m atlas */
const AFRICA_ISO_CODES = new Set([
  '012', '024', '204', '072', '854', '108', '120', '132', '140', '148',
  '174', '178', '180', '384', '262', '818', '226', '232', '748', '231',
  '266', '270', '288', '324', '624', '404', '426', '430', '434', '450',
  '454', '466', '478', '480', '504', '508', '516', '562', '566', '646',
  '678', '686', '690', '694', '706', '710', '728', '729', '834', '768',
  '788', '800', '732', '894', '716',
]);

const REACH_BY_ISO = new Map<string, CountryReach>(
  REACH_COUNTRIES.map((c) => [c.isoNumeric, c])
);

const NAIROBI_COORDS: [number, number] = [36.8219, -1.2921];

interface AfricaMapProps {
  compact?: boolean;
  darkSurface?: boolean;
  selectedIso?: string | null;
  onSelectCountry?: (country: CountryReach | null) => void;
}

export function AfricaMap({
  compact = false,
  darkSurface = false,
  selectedIso,
  onSelectCountry,
}: AfricaMapProps) {
  const [internalSelected, setInternalSelected] = useState<string>('404');
  const [hoveredIso, setHoveredIso] = useState<string | null>(null);

  const activeIso = selectedIso !== undefined ? selectedIso : internalSelected;

  const { paths, nairobiPoint, viewBox } = useMemo(() => {
    const width = 620;
    const height = compact ? 540 : 600;
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;
    const allCountries = feature(
      topology,
      topology.objects.countries
    ) as unknown as FeatureCollection<Geometry, { name?: string }>;

    const africaFeatures: Feature<Geometry, { name?: string }>[] =
      allCountries.features.filter((f) => {
        const id = String(f.id ?? '').padStart(3, '0');
        return AFRICA_ISO_CODES.has(id);
      });

    const africaCollection: FeatureCollection<Geometry, { name?: string }> = {
      type: 'FeatureCollection',
      features: africaFeatures,
    };

    const projection = geoMercator().fitExtent(
      [
        [20, 18],
        [width - 20, height - 18],
      ],
      africaCollection
    );

    const pathGenerator = geoPath(projection);

    const computedPaths = africaFeatures.map((feat) => {
      const iso = String(feat.id ?? '').padStart(3, '0');
      const d = pathGenerator(feat) ?? '';
      const centroid = pathGenerator.centroid(feat);
      const reach = REACH_BY_ISO.get(iso) ?? null;
      return {
        iso,
        name: reach?.name ?? feat.properties?.name ?? 'African Nation',
        d,
        centroid,
        reach,
      };
    });

    const nairobi = projection(NAIROBI_COORDS) ?? [0, 0];

    return {
      paths: computedPaths,
      nairobiPoint: nairobi,
      viewBox: `0 0 ${width} ${height}`,
    };
  }, [compact]);

  const focusedCountry =
    REACH_BY_ISO.get(hoveredIso ?? '') ??
    REACH_BY_ISO.get(activeIso ?? '') ??
    REACH_BY_ISO.get('404')!;

  const handleSelect = (reach: CountryReach | null) => {
    if (!reach) return;
    if (onSelectCountry) {
      onSelectCountry(reach);
    } else {
      setInternalSelected(reach.isoNumeric);
    }
  };

  return (
    <div className="w-full">
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={viewBox}
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Interactive map of Africa highlighting World-Class Research headquarters in Kenya and 11 additional named research countries"
        >
          <g>
            {paths.map(({ iso, name, d, reach }) => {
              const isHq = reach?.status === 'hq';
              const isDocumented = reach?.status === 'documented';
              const isActive = activeIso === iso || hoveredIso === iso;

              let fill = darkSurface ? '#1B3A5C' : '#DCE7EF';
              if (isHq) {
                fill = isActive ? '#0B1E34' : darkSurface ? '#9CCB45' : '#102B49';
              } else if (isDocumented) {
                fill = isActive ? '#175E84' : '#247EAD';
              } else if (isActive) {
                fill = darkSurface ? '#254C75' : '#C4D7E5';
              }

              const stroke = darkSurface ? '#102B49' : '#FFFFFF';

              return (
                <path
                  key={iso}
                  d={d}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive ? 1.5 : 0.85}
                  className={
                    reach
                      ? 'cursor-pointer transition-colors duration-150 focus:outline-none focus-visible:stroke-[#9CCB45] focus-visible:stroke-2'
                      : 'transition-colors duration-150'
                  }
                  tabIndex={reach ? 0 : undefined}
                  role={reach ? 'button' : undefined}
                  aria-label={
                    reach
                      ? `${reach.name} — ${reach.status === 'hq' ? 'Headquarters & 47-county nationwide coverage' : 'Documented research footprint'}`
                      : `${name} — Partner-reachable region`
                  }
                  onMouseEnter={() => {
                    if (reach) setHoveredIso(iso);
                  }}
                  onMouseLeave={() => setHoveredIso(null)}
                  onFocus={() => {
                    if (reach) setHoveredIso(iso);
                  }}
                  onBlur={() => setHoveredIso(null)}
                  onClick={() => handleSelect(reach)}
                  onKeyDown={(e) => {
                    if (reach && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleSelect(reach);
                    }
                  }}
                />
              );
            })}

            {/* Nairobi HQ Pin */}
            <g
              transform={`translate(${nairobiPoint[0]}, ${nairobiPoint[1]})`}
              className="pointer-events-none"
            >
              <circle
                r={9}
                fill="#9CCB45"
                fillOpacity={0.28}
              />
              <circle
                r={4.5}
                fill="#9CCB45"
                stroke="#102B49"
                strokeWidth={1.5}
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Legend */}
      <div
        className={`mt-4 pt-4 border-t flex flex-wrap items-center gap-x-6 gap-y-2 text-xs ${
          darkSurface
            ? 'border-white/15 text-slate-300'
            : 'border-[#DCE6EE] text-[#516274]'
        }`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`inline-block w-3 h-3 rounded-[2px] ${
              darkSurface ? 'bg-[#9CCB45]' : 'bg-[#102B49]'
            }`}
            aria-hidden="true"
          />
          <span>Kenya (HQ · 47 counties)</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="inline-block w-3 h-3 rounded-[2px] bg-[#247EAD]"
            aria-hidden="true"
          />
          <span>Named research countries (11)</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`inline-block w-3 h-3 rounded-[2px] ${
              darkSurface ? 'bg-[#1B3A5C]' : 'bg-[#DCE7EF]'
            }`}
            aria-hidden="true"
          />
          <span>Partner-network reachable</span>
        </div>
      </div>

      {/* Active Country Readout */}
      {!compact && (
        <div
          className={`mt-4 p-4 border ${
            darkSurface
              ? 'bg-white/5 border-white/15 text-white'
              : 'bg-[#F2F7FA] border-[#DCE6EE] text-[#172638]'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <MapPin
                  className={`w-4 h-4 shrink-0 ${
                    focusedCountry.status === 'hq'
                      ? 'text-[#9CCB45]'
                      : 'text-[#247EAD]'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-semibold text-base font-[var(--font-display)]">
                  {focusedCountry.name}
                </span>
                <span
                  className={`text-xs ${
                    darkSurface ? 'text-slate-300' : 'text-[#516274]'
                  }`}
                >
                  · {focusedCountry.region}
                </span>
              </div>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  darkSurface ? 'text-slate-200' : 'text-[#516274]'
                }`}
              >
                {focusedCountry.note}
              </p>
            </div>
          </div>
        </div>
      )}

      {compact && (
        <div
          className={`mt-3 text-sm leading-relaxed ${
            darkSurface ? 'text-slate-200' : 'text-[#516274]'
          }`}
        >
          <span
            className={`font-semibold ${
              darkSurface ? 'text-white' : 'text-[#102B49]'
            }`}
          >
            {focusedCountry.name}:
          </span>{' '}
          {focusedCountry.note}
        </div>
      )}
    </div>
  );
}
