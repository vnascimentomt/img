import { MessageCircle } from "lucide-react";
export function WhatsApp(){
 const number=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
 if(!number || number.includes("X")) return null;
 return <a href={`https://wa.me/${number}`} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp" className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#19a765] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#148b54]"><MessageCircle size={25}/></a>
}