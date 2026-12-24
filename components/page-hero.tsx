import Link from "next/link";
import { ArrowRight } from "lucide-react";
export function PageHero({eyebrow,title,description}:{eyebrow:string;title:string;description:string}){
 return <section className="hero-grid border-b border-slate-100 py-20 md:py-28"><div className="container"><div className="max-w-3xl"><span className="eyebrow">{eyebrow}</span><h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-[-.05em] text-navy md:text-6xl">{title}</h1><p className="lead mt-6 max-w-2xl">{description}</p><div className="mt-8"><Link href="/contato" className="btn btn-primary">Solicitar demonstração <ArrowRight size={16}/></Link></div></div></div></section>
}