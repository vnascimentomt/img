"use client";
import { useState } from "react";
import { Send } from "lucide-react";
export function ContactForm(){
 const [status,setStatus]=useState("");
 const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault(); setBusy(true); setStatus("");
  const form=e.currentTarget; const data=Object.fromEntries(new FormData(form).entries());
  try { const res=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}); const body=await res.json(); if(!res.ok) throw new Error(body.message||"Não foi possível enviar sua solicitação."); form.reset(); setStatus("Solicitação enviada. Nossa equipe entrará em contato."); }
  catch(err){setStatus(err instanceof Error?err.message:"Não foi possível enviar. Tente novamente mais tarde.");}
  finally{setBusy(false);}
 }
 return <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft md:p-8">
  <div className="grid gap-5 sm:grid-cols-2">
   <Field label="Seu nome" name="name" placeholder="Nome completo" required/>
   <Field label="Nome da empresa" name="company" placeholder="Empresa" required/>
   <Field label="E-mail corporativo" name="email" placeholder="voce@empresa.com.br" type="email" required/>
   <Field label="Telefone / WhatsApp" name="phone" placeholder="(00) 00000-0000" required/>
   <div><label className="label" htmlFor="segment">Segmento da empresa</label><select className="input" id="segment" name="segment" defaultValue=""><option value="" disabled>Selecione</option>{["Comércio e varejo","Clínicas e consultórios","Distribuidoras","Prestadores de serviços","Imobiliárias","Tecnologia","Outro"].map(x=><option key={x}>{x}</option>)}</select></div>
   <div><label className="label" htmlFor="product">Produto de interesse</label><select className="input" id="product" name="product" defaultValue=""><option value="" disabled>Selecione</option>{["mesoftware Atendimento","mesoftware Automação","mesoftware Inteligência","Mais de uma solução","Ainda não sei"].map(x=><option key={x}>{x}</option>)}</select></div>
   <div className="sm:col-span-2"><label className="label" htmlFor="team">Quantidade aproximada de atendentes</label><select className="input" id="team" name="team" defaultValue=""><option value="" disabled>Selecione</option>{["1 a 5","6 a 10","11 a 25","26 a 50","Mais de 50","Não se aplica"].map(x=><option key={x}>{x}</option>)}</select></div>
   <div className="sm:col-span-2"><label className="label" htmlFor="message">Como podemos ajudar?</label><textarea className="input min-h-32 resize-y" id="message" name="message" placeholder="Descreva brevemente sua necessidade..." required/></div>
  </div>
  <label className="mt-5 flex items-start gap-3 text-xs leading-5 text-slate-500"><input type="checkbox" name="privacyConsent" value="yes" required className="mt-1"/> Autorizo o contato da mesoftware sobre esta solicitação e declaro que li a Política de Privacidade.</label>
  <button disabled={busy} className="btn btn-primary mt-6 w-full sm:w-auto" type="submit">{busy?"Enviando...":"Enviar solicitação"} <Send size={16}/></button>
  {status&&<p role="status" className="mt-4 rounded-lg bg-pale p-3 text-sm text-slate-700">{status}</p>}
  <p className="mt-4 text-xs leading-5 text-slate-400">O formulário depende da configuração de um serviço de recebimento no backend. Até essa integração ser ativada, as solicitações não serão armazenadas nem encaminhadas.</p>
 </form>
}
function Field({label,name,placeholder,type="text",required=false}:{label:string;name:string;placeholder:string;type?:string;required?:boolean}){return <div><label className="label" htmlFor={name}>{label}</label><input className="input" id={name} name={name} type={type} placeholder={placeholder} required={required}/></div>}
