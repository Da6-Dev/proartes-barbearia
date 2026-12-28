import { site } from "../data/site.ts";
import { PhoneLink, RouteButton, WhatsAppButton } from "../ui/links.tsx";
import { Photo } from "../ui/Photo.tsx";

export function Location() {
  const { address, openingHours } = site;
  return (
    <section id="endereco" className="bg-surface">
      <div className="grid items-stretch lg:grid-cols-[1.15fr_1fr]">
        <Photo
          name="salao"
          sizes="(width >= 64rem) 55vw, 100vw"
          className="h-full max-h-[52rem] min-h-80 w-full object-cover"
        />
        <div className="location-copy">
          <h2 className="label">Como chegar</h2>
          <address className="mt-4 not-italic">
            <span className="title-lg block">{address.street}</span>
            <span className="mt-4 block text-lg text-muted">
              {address.district}, {address.city} - {address.state}, {address.postalCode}
            </span>
          </address>
          <div className="mt-7 flex flex-wrap gap-3">
            <RouteButton placement="endereco" />
            <WhatsAppButton placement="endereco" />
          </div>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-8 border-t border-border pt-8">
            <div>
              <h3 className="label">Telefone e WhatsApp</h3>
              <p className="mt-1 text-lg">
                <PhoneLink placement="endereco" />
              </p>
            </div>
            <div>
              <h3 className="label">Horários</h3>
              <p className="mt-2 text-lg">Por ordem de chegada.</p>
              {openingHours.length > 0 ? (
                <dl className="mt-3 whitespace-nowrap text-lg tabular-nums">
                  {openingHours.map(({ label, opens, closes }) => (
                    <div key={label} className="flex justify-between gap-6">
                      <dt>{label}</dt>
                      <dd>
                        {opens} às {closes}
                      </dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-6">
                    <dt>Domingo</dt>
                    <dd>Fechado</dd>
                  </div>
                </dl>
              ) : (
                <p className="mt-3 text-pretty text-muted">
                  Mande mensagem para saber os horários.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
