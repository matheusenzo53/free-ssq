# Guia Rápido - Sistema de Pagamentos

## 🚀 Inicialização Rápida

### 1. Instalar Dependências

```bash
npm install
```

### 2. Iniciar Backend (Terminal 1)

```bash
npm run backend
```

O servidor backend rodará em `http://localhost:3001`

### 3. Iniciar Frontend (Terminal 2)

```bash
npm run dev
```

O frontend rodará em `http://localhost:5173`

## 🔧 Configuração Necessária

### Variáveis de Ambiente

O arquivo `.env` já está configurado com:
- Token de produção do Mercado Pago
- URLs do frontend e backend
- Credenciais do Firebase

**IMPORTANTE**: Adicione as credenciais do Firebase Admin no `.env`:

```env
FIREBASE_CLIENT_EMAIL=seu-service-account@email.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nsua-chave\n-----END PRIVATE KEY-----"
```

## 📝 Fluxo de Teste

### Testar Pagamento

1. Acesse `http://localhost:5173`
2. Faça login ou cadastre-se
3. Vá para "Planos" no menu
4. Selecione um plano pago (Prata, Ouro ou Platina)
5. Clique em "Assinar Plano"
6. Na tela de pagamento, preencha os dados
7. Confirme o pagamento

### Será redirecionado para:

- Checkout oficial do Mercado Pago
- Complete o pagamento usando cartões de teste

### Cartões de Teste (Mercado Pago)

**Aprovado:**
- Número: 5031 4332 1540 6351
- CVV: 123
- Validade: 11/25
- Nome: APRO TEST

**Recusado:**
- Número: 5031 7557 3453 0604
- CVV: 123
- Validade: 11/25
- Nome: OTHE TEST

## 🎯 Funcionalidades Implementadas

### ✅ Upgrade de Plano (Pagamento Obrigatório)

- Usuário clica em "Fazer Upgrade"
- Redireciona para tela de pagamento
- Processa pagamento real via Mercado Pago
- Atualiza plano após confirmação

### ✅ Downgrade de Plano (Gratuito)

- Usuário clica em "Fazer Downgrade"
- Confirma ação no modal
- Plano é atualizado imediatamente

### ✅ Cancelamento de Assinatura

- Disponível em "Gerenciar Assinatura"
- Retorna ao plano Bronze (gratuito)
- Sem cobrança adicional

## 📊 Valores dos Planos

| Plano | Valor Mensal |
|-------|--------------|
| SSQ Bronze | Gratuito |
| SSQ Prata | R$ 49,90 |
| SSQ Ouro | R$ 79,90 |
| SSQ Platina | R$ 129,90 |

## 🔐 Segurança

### Validações Implementadas

- ✅ Dados bancários validados no frontend
- ✅ Pagamentos processados via Mercado Pago
- ✅ Webhook valida status na API do Mercado Pago
- ✅ Status de pedidos no Firestore (imutável pelo cliente)
- ✅ Upgrades SEMPRE requerem pagamento confirmado

### Prevenção de Upgrades Gratuitos

O sistema garante que:
- Upgrades redirecionam para tela de pagamento
- Plano só é atualizado após confirmação do Mercado Pago
- Webhook valida status real do pagamento
- Tentativas de burlar são bloqueadas no backend

## 🐛 Troubleshooting

### Backend não inicia

```bash
# Verifique se a porta 3001 está livre
lsof -i :3001

# Se estiver em uso, mate o processo
kill -9 <PID>
```

### Erro de Firebase

- Confirme que as credenciais do Firebase Admin estão no `.env`
- Verifique se o formato da chave privada está correto (com `\n`)

### Pagamento não processa

- Verifique se o backend está rodando
- Confirme que o token do Mercado Pago está correto
- Veja os logs no terminal do backend

## 📁 Estrutura de Arquivos

```
src/
├── backend/
│   ├── server.js              # API de pagamentos
│   └── firebase-admin.js      # Integração Firestore
├── pages/
│   ├── PlanosPage.tsx         # Seleção de planos
│   ├── TelaPagamentoPage.jsx  # Checkout
│   └── GerenciarAssinaturaPage.jsx  # Gerenciar plano
├── services/
│   └── paymentService.ts      # Cliente API
└── data/
    └── plans.ts               # Configuração de planos
```

## 🔄 Fluxo Completo

```
[Usuário]
    ↓
[Seleciona Plano]
    ↓
[Preenche Dados]
    ↓
[Backend cria pedido no Firestore]
    ↓
[Backend cria preferência no Mercado Pago]
    ↓
[Usuário redireciona para checkout MP]
    ↓
[Mercado Pago processa pagamento]
    ↓
[Webhook recebe notificação]
    ↓
[Backend atualiza status no Firestore]
    ↓
[Usuário retorna ao site]
    ↓
[Sistema verifica status e atualiza plano]
```

## 📞 Suporte

Para mais informações, consulte `PAYMENT_SETUP.md`

## ⚠️ IMPORTANTE

- **NUNCA** commite o arquivo `.env` com credenciais reais
- Use o token de **PRODUÇÃO** do Mercado Pago para pagamentos reais
- Configure o webhook no painel do Mercado Pago para produção
- Teste sempre com cartões de teste antes de ir para produção
