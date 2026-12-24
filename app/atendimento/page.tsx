import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = {
  title: "Me° Software Atendimento | Plataforma Omnichannel",
  description:
    "Centralize conversas em múltiplos canais, organize equipes e profissionalize sua operação com implantação e treinamento completos pela Me° Software.",
};

export default function Page() {
  return (
    <ProductPage
      eyebrow="PRODUTO 01 · ATENDIMENTO OMNICHANNEL"
      title="Todas as conversas da sua empresa em um só lugar."
      description="Profissionalize o relacionamento com seus clientes com a plataforma de atendimento omnichannel da Me° Software: caixa de entrada compartilhada, organização por equipes, implantação completa e treinamento da sua operação."
      problem="Quando o atendimento acontece em vários celulares ou contas isoladas, a empresa perde histórico, demora para responder e não consegue acompanhar a performance do time. Sem centralização, oportunidades comerciais esfriam e o cliente precisa repetir a mesma história a cada contato."
      benefits={[
        "Centralize os canais de comunicação da empresa em um único ambiente de trabalho.",
        "Organize atendentes, equipes e departamentos com histórico completo de cada cliente.",
        "Implante sem dor de cabeça: entregamos o ambiente configurado e pronto para uso.",
        "Capacite seu time com treinamento prático focado na rotina diária de atendimento.",
      ]}
      features={[
        "Caixa de entrada compartilhada para múltiplos canais compatíveis",
        "Gestão de equipes, caixas de entrada, etiquetas, macros e respostas rápidas",
        "Distribuição e atribuição de conversas com notas internas entre atendentes",
        "Histórico unificado de interações e cadastro organizado por contato",
        "Relatórios e indicadores operacionais para acompanhamento da gestão",
        "Instalação completa, configuração inicial e treinamento da equipe inclusos",
      ]}
      examples={[
        "Equipes comerciais atendendo no mesmo número e acompanhando cada negociação sem perder histórico.",
        "Times de suporte direcionando chamados por departamento com respostas rápidas e notas internas.",
        "Gestores acompanhando o volume de atendimentos e a distribuição das demandas em tempo real.",
      ]}
      integration="Conectamos os canais de comunicação compatíveis e avaliamos integrações com formulários, automações e sistemas internos via API ou webhooks, conforme disponibilidade técnica e escopo do projeto."
      faq={[
        {
          q: "A Me° Software Atendimento reúne todos os canais em uma única tela?",
          a: "Sim. Os canais compatíveis contratados são reunidos em uma caixa de entrada compartilhada para que sua equipe responda com contexto e agilidade.",
        },
        {
          q: "Como funciona a implantação e o treinamento?",
          a: "Nossa equipe cuida da instalação e da configuração inicial do ambiente (equipes, filas, etiquetas e respostas rápidas) e realiza o treinamento completo para atendentes e gestores.",
        },
        {
          q: "É possível separar o atendimento por setores ou departamentos?",
          a: "Sim. Estruturamos as equipes, caixas de entrada e permissões conforme o organograma da sua empresa para que cada solicitação chegue ao time responsável.",
        },
        {
          q: "A plataforma funciona em ambiente próprio para a minha empresa?",
          a: "Sim. O ambiente é dedicado à sua operação com a identidade visual da Me° Software, e as condições de infraestrutura, domínio e suporte contínuo são definidas na proposta comercial.",
        },
      ]}
    />
  );
}