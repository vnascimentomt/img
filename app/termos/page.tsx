import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Termos de Uso | Me° Software",
  description:
    "Condições gerais de utilização do site institucional da Me° Software.",
};

export default function Termos() {
  return (
    <>
      <PageHero
        eyebrow="DOCUMENTOS"
        title="Termos de Uso"
        description="Condições gerais de utilização do site institucional da Me° Software."
      />
      <section className="section">
        <div className="container prose max-w-3xl prose-slate">
          <p>
            <strong>Aviso importante:</strong> Este documento é um modelo
            institucional inicial e deve ser validado pela assessoria jurídica
            da Me° Software antes da publicação definitiva.
          </p>

          <h2>1. Aceitação e objeto</h2>
          <p>
            Estes Termos de Uso regulam o acesso e a navegação no site
            institucional da <strong>Me° Software</strong>. Ao utilizar o site, o
            usuário declara ciência e concordância com as condições aqui
            descritas, sem prejuízo de normas cogentes aplicáveis.
          </p>

          <h2>2. Natureza informativa e contratação</h2>
          <p>
            O conteúdo disponibilizado tem caráter institucional e informativo. O
            envio de mensagens, solicitações de demonstração ou formulários não
            constitui, por si só, proposta vinculante nem contratação de
            serviços.
          </p>
          <p>
            Escopo, funcionalidades, integrações, níveis de serviço (SLA),
            valores, prazos, suporte e responsabilidades serão formalizados em
            proposta comercial e contrato próprio.
          </p>

          <h2>3. Uso adequado e restrições</h2>
          <p>
            O usuário compromete-se a utilizar o site de forma lícita, ética e
            compatível com a legislação vigente, sendo vedado:
          </p>
          <ul>
            <li>
              Praticar atos que comprometam a segurança, integridade ou
              disponibilidade da infraestrutura do site;
            </li>
            <li>
              Realizar raspagem automatizada não autorizada, engenharia reversa
              indevida ou tentativas de acesso restrito;
            </li>
            <li>
              Transmitir conteúdos ilícitos, difamatórios, enganosos ou
              códigos maliciosos.
            </li>
          </ul>

          <h2>4. Propriedade intelectual e terceiros</h2>
          <p>
            Marcas, nomes comerciais (incluindo <strong>Me° Software</strong>,{" "}
            <strong>Me° Software Atendimento</strong>,{" "}
            <strong>Me° Software Automação</strong> e{" "}
            <strong>Me° Software Inteligência</strong>), layouts, textos,
            códigos e materiais exibidos pertencem aos respectivos titulares,
            nos termos da Lei de Direitos Autorais (Lei nº 9.610/1998) e da Lei
            de Propriedade Industrial (Lei nº 9.279/1996).
          </p>
          <p>
            As soluções da Me° Software podem integrar ou utilizar tecnologias,
            APIs e componentes de terceiros, observadas as respectivas licenças e
            atribuições aplicáveis.
          </p>

          <h2>5. Disponibilidade e limitações</h2>
          <p>
            A Me° Software adota esforços razoáveis para manter as informações
            atualizadas e o site operante, mas não garante disponibilidade
            ininterrupta, ausência de erros pontuais ou compatibilidade com
            todos os ambientes, observados os limites do Marco Civil da Internet
            (Lei nº 12.965/2014).
          </p>

          <h2>6. Privacidade e proteção de dados</h2>
          <p>
            O tratamento de dados pessoais eventualmente coletados por meio do
            site observa a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 —
            LGPD) e a Política de Privacidade da Me° Software.
          </p>

          <h2>7. Alterações destes termos</h2>
          <p>
            Estes Termos de Uso podem ser atualizados periodicamente para
            refletir mudanças legais, regulatórias ou operacionais. A versão
            vigente será aquela publicada nesta página.
          </p>

          <h2>8. Canal de contato e foro</h2>
          <p>
            Para dúvidas, solicitações ou notificações relacionadas a estes
            Termos de Uso, utilize o canal oficial de contato informado neste
            site.
          </p>
          <p>
            Fica eleito o foro competente nos termos da legislação brasileira
            aplicável (observadas, quando cabíveis, as regras de proteção ao
            consumidor — Lei nº 8.078/1990 — e o domicílio definido em
            contrato empresarial), para dirimir eventuais controvérsias.
          </p>
        </div>
      </section>
    </>
  );
}