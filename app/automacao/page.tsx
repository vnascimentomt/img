import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = {
  title: "Me° Software Automação",
  description:
    "Conecte plataformas e automatize processos empresariais com a Me° Software.",
};

export default function Page() {
  return (
    <ProductPage
      eyebrow="PRODUTO 02 · AUTOMAÇÃO"
      title="Menos tarefas manuais. Mais fluidez na operação."
      description="Conecte ferramentas, organize etapas e automatize atividades repetitivas para que sua equipe dedique mais tempo ao que realmente importa."
      problem="Informações duplicadas, tarefas manuais e sistemas que não conversam entre si consomem tempo e aumentam o risco de falhas. A automação aproxima processos e reduz etapas operacionais desnecessárias."
      benefits={[
        "Mapeie tarefas repetitivas que podem ser automatizadas.",
        "Conecte plataformas e sistemas com integrações adequadas.",
        "Crie fluxos de notificações e encaminhamento de informações.",
        "Acompanhe processos com regras claras e rastreáveis.",
      ]}
      features={[
        "Automação de tarefas e etapas operacionais",
        "Integração entre plataformas por APIs e conectores",
        "Disparo de notificações e alertas automáticos",
        "Transferência e organização de informações",
        "Fluxos personalizados conforme regras do negócio",
        "Acompanhamento e tratamento de falhas de execução",
      ]}
      examples={[
        "Encaminhar automaticamente um novo contato para a equipe responsável.",
        "Atualizar informações entre ferramentas conectadas.",
        "Notificar responsáveis quando uma etapa do processo exigir ação.",
      ]}
      integration="As possibilidades dependem dos sistemas envolvidos, das APIs disponíveis, das permissões de acesso e da estabilidade dos serviços externos. O escopo é validado antes da implantação."
      faq={[
        {
          q: "É possível automatizar qualquer processo?",
          a: "Nem todo processo deve ser automatizado. A Me° Software avalia etapas, regras, exceções e sistemas envolvidos para identificar automações viáveis.",
        },
        {
          q: "Preciso trocar os sistemas que já utilizo?",
          a: "Não necessariamente. O objetivo é avaliar formas de conectar as ferramentas existentes, quando houver compatibilidade técnica.",
        },
        {
          q: "Os fluxos podem ser personalizados?",
          a: "Sim. O desenho dos fluxos é definido de acordo com as necessidades e regras operacionais acordadas no projeto.",
        },
      ]}
    />
  );
}