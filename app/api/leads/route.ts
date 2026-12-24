import { NextResponse } from "next/server";
export async function POST(){
 return NextResponse.json(
  { message: "O recebimento de solicitações ainda não foi configurado. Entre em contato pelo canal comercial ou tente novamente mais tarde." },
  { status: 503 }
 );
}
