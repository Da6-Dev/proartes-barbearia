import { site } from "../data/site.ts";
import { Layout } from "../ui/Layout.tsx";
import { PhoneLink } from "../ui/links.tsx";

export function Privacy() {
  const { legal, address } = site;
  return (
    <Layout>
      <article className="page prose-page py-section">
        <h1 className="title-lg">Política de Privacidade</h1>
        <p>Atualizada em 28 de dezembro de 2026.</p>
        <p>
          Este site apresenta a {site.name} e leva você ao mapa, ao WhatsApp e ao telefone. Ele não
          tem formulário, não cria conta e não usa cookies nem ferramentas de análise ou
          publicidade.
        </p>

        <h2>Quem responde pelos dados</h2>
        <p>
          {legal.companyName ?? site.name}
          {legal.cnpj && `, CNPJ ${legal.cnpj}`}, {address.street}, {address.district},{" "}
          {address.city} - {address.state}.
        </p>

        <h2>O que é registrado quando você visita</h2>
        <p>
          O servidor que hospeda o site pode registrar dados técnicos do acesso, como endereço IP,
          data, hora e navegador. Eles servem para manter o site no ar e seguro, com base no
          legítimo interesse e nas obrigações legais de guarda de registros.
        </p>

        <h2>Mapa, Instagram, WhatsApp e telefone</h2>
        <p>
          Os links do Google Maps, do Instagram e do WhatsApp abrem serviços de terceiros. Cada um
          segue a própria política de privacidade.
        </p>
        <p>
          Se você ligar ou mandar mensagem, usamos o que nos contar apenas para atender o seu
          pedido.
        </p>

        <h2>Seus direitos</h2>
        <p>
          A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) garante que você possa confirmar se
          temos dados seus, acessar, corrigir ou pedir a exclusão deles, entre outros direitos do
          artigo 18.
        </p>
        <p>
          Para isso, fale com a barbearia pelo telefone <PhoneLink placement="privacidade" />
          {legal.email && (
            <>
              {" "}
              ou pelo e-mail{" "}
              <a className="text-link" href={`mailto:${legal.email}`}>
                {legal.email}
              </a>
            </>
          )}
          .
        </p>
      </article>
    </Layout>
  );
}
