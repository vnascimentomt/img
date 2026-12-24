import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Política de Privacidade | Me° Software",
  description:
    "Informações sobre o tratamento de dados pessoais nos canais digitais da Me° Software, em conformidade com a LGPD.",
};

export default function Privacidade() {
  return (
    <>
      <PageHero
        eyebrow="DOCUMENTOS"
        title="Política de Privacidade"
        description="Informações sobre o tratamento de dados pessoais nos canais digitais da Me° Software."
      />
      <section className="section">
        <div className="container prose max-w-3xl prose-slate">
          <p>
            <strong>Aviso importante:</strong> Esta página é um modelo
            institucional inicial e deve ser revisada por responsável jurídico ou
            encarregado pelo tratamento de dados (DPO) da{" "}
            <strong>Me° Software</strong> antes da publicação definitiva.
          </p>

          <h2>1. Identificação do controlador</h2>
          <p>
            Esta Política de Privacidade aplica-se aos canais digitais
            institucionais da <strong>Me° Software</strong> (incluindo referências
            às soluções <strong>Me° Software Atendimento</strong>,{" "}
            <strong>Me° Software Automação</strong> e{" "}
            <strong>Me° Software Inteligência</strong>). Antes da publicação
            oficial, preencha razão social, CNPJ, endereço e canal de
            privacidade.
          </p>

          <h2>2. Dados pessoais coletados</h2>
          <p>
            Os dados pessoais tratados dependem da interação do usuário com o
            site:
          </p>
          <ul>
            <li>
              <strong>Dados informados voluntariamente:</strong> nome, empresa,
              cargo, e-mail, telefone e descrição da necessidade em
              formulários de contato ou solicitação de demonstração.
            </li>
            <li>
              <strong>Dados técnicos de navegação:</strong> endereço IP, tipo de
              navegador, páginas acessadas e registros de acesso, quando
              aplicável para segurança e estabilidade.
            </li>
          </ul>

          <h2>3. Finalidades e bases legais (LGPD)</h2>
          <p>
            O tratamento de dados pessoais pela Me° Software ocorre nos termos
            da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), para:
          </p>
          <ul>
            <li>
              Responder solicitações, enviar propostas e realizar procedimentos
              preliminares de contratação (execução de contrato ou diligências
              pré-contratuais);
            </li>
            <li>
              Garantir segurança da informação, prevenção a fraudes e
              continuidade operacional (legítimo interesse, respeitados os
              direitos do titular);
            </li>
            <li>
              Cumprir obrigações legais, regulatórias ou determinações de
              autoridades competentes;
            </li>
            <li>
              Atividades específicas que exijam autorização prévia, quando
              aplicável (consentimento).
            </li>
          </ul>

          <h2>4. Compartilhamento, segurança e retenção</h2>
          <p>
            O compartilhamento de dados com provedores de infraestrutura,
            hospedagem, comunicação ou apoio operacional é restrito ao
            necessário para a prestação dos serviços, sob obrigações de
            confidencialidade e medidas técnicas de segurança.
          </p>
          <p>
            Os dados são mantidos apenas pelo período necessário às finalidades
            descritas, aos prazos de guarda legal ou ao exercício regular de
            direitos, sendo eliminados ou anonimizados após o término do
            tratamento.
          </p>

          <h2>5. Direitos do titular</h2>
          <p>
            Nos termos do art. 18 da LGPD, o titular pode solicitar confirmação
            da existência de tratamento, acesso, correção, anonimização,
            portabilidade, eliminação, informações sobre compartilhamento e
            revogação de consentimento pelo canal oficial de contato informado
            neste site.
          </p>

          <h2>6. Atualizações e vigência</h2>
          <p>
            Esta política pode ser atualizada para refletir alterações legais,
            técnicas ou operacionais. Inclua a data de vigência e a versão
            vigente antes da publicação final.
          </p>
        </div>
      </section>
    </>
  );
}