import { CallButton, WhatsAppButton } from "../ui/links.tsx";
import { Seal } from "../ui/Seal.tsx";

const steps = [
  "Mande uma mensagem ou ligue.",
  "Combine o dia e a hora.",
  "Sente na cadeira e conte a ideia.",
];

export function Booking() {
  return (
    <section className="on-gold overflow-clip py-section">
      <div className="page grid items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="title-hero">Bora cortar?</h2>
          <ol className="mt-8 space-y-3 text-xl">
            {steps.map((step, index) => (
              <li key={step} className="flex items-baseline gap-4">
                <span className="step-number" aria-hidden="true">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <WhatsAppButton placement="final" tone="dark" />
            <CallButton placement="final" />
          </div>
        </div>
        <Seal className="mx-auto w-full max-w-[26rem]" />
      </div>
    </section>
  );
}
