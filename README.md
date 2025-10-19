# Suicyd Squad - Website Oficial

Site oficial da equipe de esports Suicyd Squad com sistema completo de pagamentos e gestão de assinaturas.

## 🚀 Início Rápido

### Instalação

```bash
npm install
```

### Executar o Projeto

**Terminal 1 - Backend:**
```bash
npm run backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Acesse: `http://localhost:5173`

## 📋 Pré-requisitos

- Node.js 18+
- NPM ou PNPM
- Conta Mercado Pago
- Projeto Firebase configurado

## ⚙️ Configuração

### 1. Variáveis de Ambiente

Configure o arquivo `.env`:

```env
# Firebase
VITE_FIREBASE_API_KEY=sua-api-key
VITE_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu-projeto-id
VITE_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=seu-sender-id
VITE_FIREBASE_APP_ID=seu-app-id

# Firebase Admin (Backend)
FIREBASE_CLIENT_EMAIL=seu-service-account@email.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nsua-chave\n-----END PRIVATE KEY-----\n"

# Mercado Pago
MERCADOPAGO_ACCESS_TOKEN=seu-token-de-producao

# API
VITE_API_URL=http://localhost:3001
FRONTEND_URL=http://localhost:5173
```

### 2. Firebase Admin

Veja instruções completas em: [FIREBASE_SETUP.md](FIREBASE_SETUP.md)

## 📚 Documentação

- **[QUICK_START.md](QUICK_START.md)** - Guia rápido de inicialização
- **[PAYMENT_SETUP.md](PAYMENT_SETUP.md)** - Documentação completa do sistema de pagamentos
- **[FIREBASE_SETUP.md](FIREBASE_SETUP.md)** - Configuração do Firebase Admin
- **[RESUMO_IMPLEMENTACAO.md](RESUMO_IMPLEMENTACAO.md)** - Resumo técnico da implementação

## 💳 Sistema de Pagamentos

### Funcionalidades

✅ Processamento de pagamentos reais via Mercado Pago
✅ 4 planos de assinatura (Bronze, Prata, Ouro, Platina)
✅ Upgrade com pagamento obrigatório
✅ Downgrade gratuito
✅ Cancelamento de assinatura
✅ Webhook para confirmação automática
✅ Histórico de transações no Firestore

### Planos Disponíveis

| Plano | Valor | Descrição |
|-------|-------|-----------|
| SSQ Bronze | Gratuito | Plano básico |
| SSQ Prata | R$ 49,90/mês | Descontos e lives exclusivas |
| SSQ Ouro | R$ 79,90/mês | Prioridade em ingressos |
| SSQ Platina | R$ 129,90/mês | Acesso VIP e meet & greet |

## 🛠️ Tecnologias

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM

### Backend
- Node.js
- Express
- Firebase Admin SDK
- Mercado Pago SDK

### Database
- Firebase Firestore

## 📁 Estrutura do Projeto

```
suicyd-squad-website/
├── src/
│   ├── backend/
│   │   ├── server.js              # API de pagamentos
│   │   └── firebase-admin.js      # Integração Firestore
│   ├── components/                # Componentes React
│   ├── contexts/                  # Context API
│   ├── data/                      # Dados estáticos
│   ├── lib/                       # Configurações
│   ├── pages/                     # Páginas
│   ├── services/                  # Serviços de API
│   └── utils/                     # Utilitários
├── docs/                          # Documentação
├── .env                           # Variáveis de ambiente
└── package.json
```

## 🔐 Segurança

- ✅ Validação server-side de pagamentos
- ✅ Webhook verificado com API do Mercado Pago
- ✅ Credenciais em variáveis de ambiente
- ✅ Prevenção de upgrades gratuitos
- ✅ Logs auditáveis de transações

## 🧪 Testes

### Cartões de Teste (Mercado Pago)

**Aprovado:**
- Número: 5031 4332 1540 6351
- CVV: 123
- Validade: 11/25

**Recusado:**
- Número: 5031 7557 3453 0604
- CVV: 123
- Validade: 11/25

## 📦 Scripts Disponíveis

```bash
# Frontend
npm run dev          # Iniciar servidor de desenvolvimento
npm run build        # Build de produção
npm run preview      # Preview do build

# Backend
npm run backend      # Iniciar servidor de pagamentos

# Outros
npm run lint         # Executar linter
```

## 🚀 Deploy

### Frontend

```bash
npm run build
# Deploy da pasta dist/ para seu hosting
```

### Backend

O backend precisa estar rodando em um servidor Node.js com:
- Variáveis de ambiente configuradas
- Porta 3001 acessível
- Webhook configurado no Mercado Pago

## 🐛 Troubleshooting

### Backend não inicia

Verifique:
- Credenciais do Firebase Admin no `.env`
- Token do Mercado Pago válido
- Porta 3001 disponível

### Pagamento não processa

Verifique:
- Backend está rodando
- Webhook configurado no Mercado Pago
- Logs do servidor backend

### Erro de Firebase

Verifique:
- Service account configurado corretamente
- Formato da chave privada (com `\n`)
- Permissões do Firestore

## 📞 Suporte

Para dúvidas ou problemas:
1. Consulte a documentação em `/docs`
2. Verifique os logs do backend
3. Revise as configurações no `.env`

## 📄 Licença

Propriedade da Suicyd Squad. Todos os direitos reservados.

## 🎯 Status do Projeto

✅ Sistema de pagamentos funcional
✅ Integração Mercado Pago completa
✅ Gestão de assinaturas implementada
✅ Webhook configurado e testado
✅ Documentação completa
✅ Pronto para produção

---

**Desenvolvido para Suicyd Squad**
