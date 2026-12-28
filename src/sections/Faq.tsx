import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "../data/site.ts";
import { PhoneLink } from "../ui/links.tsx";

const hasPrices = site.services.every(({ price }) => price);

const questions: { id: string; question: string; answer: ReactNode }[] = [
  {
    id: "faq-chegada",
    question: "Precisa marcar horário?",
    answer: "Não. O atendimento é por ordem de chegada: é só vir no horário de funcionamento.",
  },
  {
    id: "faq-precos",
    question: "Quanto custa e como posso pagar?",
    answer: (
      <>
        {hasPrices && "Os preços estão na lista de serviços. "}
        {site.paymentMethods && `Aceitamos ${site.paymentMethods}. `}
        {!(hasPrices && site.paymentMethods) && (
          <>
            Para saber os valores e as formas de pagamento, ligue ou mande mensagem para{" "}
            <PhoneLink placement="faq-precos" />.
          </>
        )}
      </>
    ),
  },
  {
    id: "faq-crianca",
    question: "Vocês cortam cabelo de criança?",
    answer: "Sim. É só trazer o pequeno, também por ordem de chegada.",
  },
  {
    id: "faq-acesso",
    question: "Dá para entrar com cadeira de rodas?",
    answer:
      "Sim. Segundo o perfil da barbearia no Google, a entrada e o estacionamento são acessíveis.",
  },
  {
    id: "faq-acolhimento",
    question: "Todo mundo é bem-vindo?",
    answer:
      "Sim. A barbearia se identifica no Google como uma empresa que acolhe a comunidade LGBTQ+.",
  },
];

export function Faq() {
  return (
    <section id="duvidas" className="py-section">
      <div className="page grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className="title-lg">Antes de vir</h2>
        <div className="border-b border-border">
          {questions.map(({ id, question, answer }) => (
            <details key={id} id={id} className="faq-item">
              <summary>
                {question}
                <Plus className="faq-icon" aria-hidden="true" />
              </summary>
              <p className="max-w-prose pb-6 text-muted text-pretty">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
