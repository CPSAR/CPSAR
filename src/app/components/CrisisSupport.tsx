import { Phone } from "lucide-react";

export const emergencyNumbers = [
  { number: "112", label: "Emergency" },
  { number: "912", label: "Ambulance" },
  { number: "114", label: "Health services" },
];

/** Rwanda's emergency numbers, as listed at https://www.gov.rw/emergency. */
export function CrisisSupport({ title = "In danger or unable to stay safe? Call now." }: { title?: string }) {
  return (
    <div className="rounded-2xl border border-rose-300 bg-rose-50 cpsar-pad text-rose-950">
      <p className="cpsar-type-subheading font-bold">{title}</p>
      <ul className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {emergencyNumbers.map(({ number, label }) => (
          <li key={number}>
            <a href={`tel:${number}`} className="flex min-h-12 items-center gap-3 whitespace-nowrap rounded-full bg-rose-800 px-5 font-bold text-white transition-colors hover:bg-rose-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900">
              <Phone aria-hidden="true" className="size-4 shrink-0" />
              <span>{number}</span><span className="text-sm font-semibold">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
