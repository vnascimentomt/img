import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = {
  title: "Me° Software Inteligência",
  description:
    "Aplique inteligência artificial ao atendimento e aos processos da sua empresa.",
};

export default function Page() {
  return (
    <ProductPage
      eyebrow="PRODUTO 03 · INTELIGÊNCIA"
      title="Inteligência artificial a serviço da sua operação."
      description="Aplique IA para apoiar atendimentos, consultar conhecimento empresarial e qualificar informações, mantendo as pessoas no controle dos processos."
      problem="Equipes lidam diariamente com perguntas recorrentes, grandes volumes de informação e tarefas que exigem localizar dados rapidamente. A inteligência artificial pode apoiar essas atividades quando bem configurada e supervisionada."
      benefits={[
        "Crie assistentes orientados às necessidades da empresa.",
        "Apoie a equipe com respostas e sugestões contextualizadas.",
        "Consulte documentos e conteúdos empresariais autorizados.",
        "Estruture a qualificação inicial de contatos e solicitações.",
      ]}
      features={[
        "Assistentes inteligentes para cenários definidos",
        "Atendimento assistido por inteligência artificial",
        "Consulta contextual a documentos empresariais",
        "Apoio à qualificação de oportunidades e solicitações",
        "Respostas automatizadas conforme regras configuradas",
        "Integração com fluxos e processos internos compatíveis",
      ]}
      examples={[
        "Apoiar atendentes com informações de produtos e procedimentos.",
        "Ajudar clientes a encontrar respostas em uma base de conhecimento aprovada.",
        "Organizar dados iniciais de uma oportunidade antes do contato comercial.",
      ]}
      integration="A integração com bases de conhecimento, plataformas de atendimento e sistemas internos depende da qualidade dos dados, permissões, APIs e desenho de segurança. O uso é definido conforme o caso."
      faq={[
        {
          q: "A IA substitui os atendentes?",
          a: "A proposta é apoiar a equipe e automatizar tarefas adequadas. O nível de autonomia é definido por caso de uso, regras e supervisão necessária.",
        },
        {
          q: "A IA pode consultar documentos da empresa?",
          a: "É possível estruturar consultas a conteúdos autorizados, após avaliar formatos, permissões, atualização e controles de acesso.",
        },
        {
          q: "As respostas da IA são sempre corretas?",
          a: "Não. Sistemas de IA podem cometer erros. Por isso, é importante definir limites, validações, fontes confiáveis e encaminhamento para pessoas quando necessário.",
        },
      ]}
    />
  );
}