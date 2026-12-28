import { Layout } from "../ui/Layout.tsx";
import { WhatsAppButton } from "../ui/links.tsx";

export function NotFound() {
  return (
    <Layout>
      <div className="page py-section">
        <h1 className="title-lg">Esta página não existe</h1>
        <p className="mt-5 max-w-prose text-lg text-muted">
          O endereço pode ter mudado. A barbearia continua no mesmo lugar.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <WhatsAppButton placement="404" />
          <a href={import.meta.env.BASE_URL} className="text-link">
            Voltar ao início
          </a>
        </div>
      </div>
    </Layout>
  );
}
