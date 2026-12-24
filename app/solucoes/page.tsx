import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { CTA } from "@/components/cta";
export const metadata:Metadata={title:"Soluções",description:"Conheça as soluções mesoftware de atendimento digital, automação e inteligência artificial."};
const data=[
 {number:"01",name:"mesoftware Atendimento",description:"Todos os canais de atendimento organizados em um único ambiente.",benefits:["Centralização das conversas","Gestão de equipes e departamentos","Histórico e distribuição de atendimentos","Indicadores de desempenho"],href:"/atendimento",icon:"headset" as const},
 {number:"02",name:"mesoftware Automação",description:"Elimine tarefas repetitivas e conecte os sistemas da sua empresa.",benefits:["Automação de processos","Integração entre plataformas","Notificações automáticas","Fluxos personalizados"],href:"/automacao",icon:"workflow" as const},
 {number:"03",name:"mesoftware Inteligência",description:"Utilize inteligência artificial para tornar sua operação mais eficiente.",benefits:["Assistentes inteligentes","Atendimento assistido por IA","Consulta a documentos","Qualificação de oportunidades"],href:"/inteligencia",icon:"bot" as const}
];
export default function Solucoes(){return <><section className="hero-grid py-24"><div className="container"><span className="eyebrow">PORTFÓLIO mesoftware</span><h1 className="mt-6 max-w-3xl text-5xl font-extrabold tracking-tight text-navy md:text-6xl">Tecnologia conectada à realidade da sua empresa.</h1><p className="lead mt-6 max-w-2xl">Conheça as soluções que ajudam sua equipe a atender melhor, trabalhar com mais eficiência e tomar decisões com apoio da tecnologia.</p></div></section><section className="section"><div className="container grid gap-5 lg:grid-cols-3">{data.map(p=><ProductCard key={p.number} {...p}/>)}</div></section><CTA/></>}
