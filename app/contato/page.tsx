import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Mail, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contato | Me° Software",
  description:
    "Fale com a Me° Software e solicite uma demonstração ou proposta personalizada.",
};

export default function Contato() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const whatsappUrl =
    whatsappNumber && !whatsappNumber.includes("X")
      ? `https://wa.me/${whatsappNumber}`
      : null;

  return (
    <>
      <section className="hero-grid py-20">
        <div className="container">
          <span className="eyebrow">FALE COM A ME° SOFTWARE</span>
          <h1 className="mt-6 max-w-3xl text-5xl font-extrabold tracking-tight text-navy md:text-6xl">
            Vamos conversar sobre a sua operação?
          </h1>
          <p className="lead mt-6 max-w-2xl">
            Conte o que sua empresa precisa. Vamos entender seu cenário e
            avaliar uma proposta comercial personalizada com a Me° Software.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid items-start gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <aside>
            <h2 className="text-2xl font-bold text-navy">
              Um primeiro passo para evoluir.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              Compartilhe suas necessidades, estrutura e objetivos. As
              informações ajudam a direcionar a conversa comercial sobre{" "}
              <strong>Me° Software Atendimento</strong>,{" "}
              <strong>Me° Software Automação</strong> e{" "}
              <strong>Me° Software Inteligência</strong>.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="mailto:contato@mesoftware.com.br"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue hover:text-blue"
              >
                <Mail className="text-blue" />
                contato@mesoftware.com.br
              </a>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue hover:text-blue"
                >
                  <MessageCircle className="text-blue" />
                  Conversar pelo WhatsApp
                </a>
              ) : (
                <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-500">
                  WhatsApp comercial: configure o número oficial no arquivo
                  .env.
                </div>
              )}
            </div>

            <p className="mt-8 text-xs leading-6 text-slate-400">
              Os dados enviados serão utilizados pela Me° Software para
              responder à sua solicitação, conforme a Política de Privacidade.
            </p>
          </aside>

          <ContactForm />
        </div>
      </section>
    </>
  );
}