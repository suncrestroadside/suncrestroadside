import { SERVICE_AREAS } from "@/data/service-area";
import { ZIP_MAP } from "@/data/zip-shapes";

// Static SVG map of the covered ZIP areas. Tap a ZIP to select it.
export default function ZipMap({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (zip: string) => void;
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {ZIP_MAP.map((region, i) => {
        // A covered ZIP with no drawn area (PO box ZIP) gets a badge on its region instead.
        const poBox =
          selected !== "" &&
          !region.shapes.some((s) => s.zip === selected) &&
          SERVICE_AREAS.find((a) => a.name === region.name)?.zips.includes(selected);
        return (
        <figure key={region.name} className="space-y-2">
          <figcaption className="font-bold text-slate-900">{region.name}</figcaption>
          {poBox && (
            <p
              role="status"
              className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-bold text-slate-900"
            >
              {selected} is a PO box ZIP in this area: covered (no map shape)
            </p>
          )}
          <svg
            viewBox={`0 0 ${region.w} ${region.h}`}
            role="group"
            aria-label={`Map of ${region.name} ZIP areas`}
            className={`h-auto w-full rounded-lg bg-slate-50 ${poBox ? "ring-4 ring-amber-500" : ""}`}
          >
            {region.shapes.map((s) => {
              const on = selected === s.zip;
              const fill = on
                ? i === 0 ? "fill-amber-500" : "fill-slate-700"
                : i === 0 ? "fill-amber-200" : "fill-slate-300";
              return (
                <path
                  key={s.zip}
                  d={s.d}
                  role="button"
                  tabIndex={0}
                  aria-label={`ZIP ${s.zip}`}
                  aria-pressed={on}
                  onClick={() => onSelect(s.zip)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(s.zip);
                    }
                  }}
                  className={`${fill} cursor-pointer stroke-slate-600 hover:opacity-80 focus:outline-none focus-visible:stroke-black`}
                  strokeWidth={on ? 2 : 0.8}
                  strokeLinejoin="round"
                />
              );
            })}
          </svg>
        </figure>
        );
      })}
    </div>
  );
}
