import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsApp } from "@/components/whatsapp";
export const metadata: Metadata = {
 title: { default: "Me° Software | Soluções inteligentes. Empresas mais eficientes.", template: "%s | mesoftware" },
 description: "Soluções empresariais de atendimento digital, automação de processos e inteligência artificial.",
 metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://mesoftwaretecnologia.com.br"),
 openGraph: { type:"website", locale:"pt_BR", siteName:"mesoftware", title:"mesoftware — Tecnologia inteligente", description:"Atendimento, automação e inteligência conectados à realidade do seu negócio." },
 robots: { index:true, follow:true }
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="pt-BR"><body><Header/><main>{children}</main><Footer/><WhatsApp/></body></html>;
}