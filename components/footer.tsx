import Link from "next/link";
import { Brand } from "./brand";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
export function Footer(){
 return <footer className="bg-[#091a31] text-white">
  <div className="container grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
   <div><Brand light/><p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">Tecnologia inteligente. Empresas mais eficientes. Atendimento, automação e inteligência conectados à realidade do seu negócio.</p></div>
   <div><h3 className="mb-5 text-xs font-bold uppercase tracking-[.16em] text-slate-300">Navegação</h3><div className="grid gap-3 text-sm text-slate-400"><Link href="/">Início</Link><Link href="/solucoes">Soluções</Link><Link href="/sobre">Sobre a Me° Software</Link><Link href="/contato">Contato</Link></div></div>
   <div><h3 className="mb-5 text-xs font-bold uppercase tracking-[.16em] text-slate-300">Soluções</h3><div className="grid gap-3 text-sm text-slate-400"><Link href="/atendimento">Atendimento</Link><Link href="/automacao">Automação</Link><Link href="/inteligencia">Agentes de IA</Link></div></div>
   <div><h3 className="mb-5 text-xs font-bold uppercase tracking-[.16em] text-slate-300">Contato</h3><div className="grid gap-4 text-sm text-slate-400"><p className="flex items-center gap-2"><Mail size={15}/> suporte@mesoftwaresoftware.com.br</p><p className="flex items-center gap-2"><Phone size={15}/> (65) 99334-9507</p><p className="flex items-center gap-2"><MapPin size={15}/> Cuiabá -MT ,Brasil</p></div></div>
  </div>
  <div className="border-t border-white/10"><div className="container flex flex-col justify-between gap-4 py-6 text-xs text-slate-500 sm:flex-row"><p> Me° Software © {new Date().getFullYear()}. Todos os direitos reservados. </p><div className="flex gap-6"><Link href="/privacidade">Política de Privacidade</Link><Link href="/termos">Termos de Uso</Link></div></div></div>
 </footer>
}