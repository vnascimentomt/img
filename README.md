# mesoftware — Site institucional

Projeto institucional em Next.js + TypeScript + Tailwind CSS, preparado para implantação em VPS próprio.

## Requisitos
- Node.js 20.9 ou superior
- npm

## Desenvolvimento
```bash
cp .env.example .env.local
npm install
npm run dev
```
Acesse http://localhost:3000.

## Produção
```bash
npm install
npm run build
npm run start
```
Recomenda-se executar com PM2 ou serviço systemd e colocar Nginx/Traefik como proxy reverso com HTTPS.

## Configuração
Edite `.env.local`:
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: telefone oficial com DDI e DDD, apenas números.
- `NEXT_PUBLIC_SITE_URL`: domínio canônico do site.

## Antes de publicar
1. Atualize e valide e-mail, WhatsApp, razão social, CNPJ e endereço.
2. Revise Política de Privacidade e Termos de Uso com orientação jurídica.
3. Configure o endpoint `app/api/leads/route.ts` com CRM/backend real. Atualmente ele retorna HTTP 503 intencionalmente para não simular captação de leads.
4. Configure consentimento, retenção, segurança e controles anti-spam no fluxo real.
5. Revise disponibilidade e escopo das integrações e funcionalidades anunciadas.
6. Verifique licenças e atribuições dos softwares de terceiros utilizados na operação.

## Rotas
- `/` Início
- `/solucoes`
- `/atendimento`
- `/automacao`
- `/inteligencia`
- `/sobre`
- `/contato`
- `/privacidade`
- `/termos`

## Observações
- A interface do painel na página inicial é uma representação ilustrativa, não um produto operacional.
- O formulário está preparado para integração, mas não armazena nem encaminha dados até a implementação do backend.
- O botão flutuante do WhatsApp aparece quando o número válido estiver configurado.
- O projeto usa textos e recursos editáveis, sem inventar clientes, depoimentos ou métricas.
