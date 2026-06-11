import { AlertTriangle, ArrowRight } from "lucide-react";

export function EmergencyStrip({
  href = "/book",
  label = "Start simulated request",
  message = "Demo urgent-service flow. No real dispatch is available."
}: {
  href?: string;
  label?: string;
  message?: string;
}) {
  return (
    <section className="bg-flow-red text-white">
      <a
        className="mx-auto flex min-h-14 max-w-7xl flex-col items-center justify-center gap-2 px-4 py-3 text-center font-black uppercase sm:flex-row"
        href={href}
      >
        <span className="flex items-center gap-2">
          <AlertTriangle aria-hidden="true" className="h-5 w-5" />
          {message}
        </span>
        <span className="flex items-center gap-1 text-sm">
          {label}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </a>
    </section>
  );
}
