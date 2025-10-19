# Arquitetura do Sistema de Pagamentos

## Visão Geral

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │  PlanosPage  │  │ TelaPagamento│  │  Gerenciar   │         │
│  │              │→ │    Page      │→ │  Assinatura  │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│          ↓                ↓                   ↓                  │
│  ┌──────────────────────────────────────────────────┐          │
│  │         paymentService.ts (API Client)           │          │
│  └──────────────────────────────────────────────────┘          │
│                          ↓                                       │
└──────────────────────────┼───────────────────────────────────────┘
                           ↓
┌──────────────────────────┼───────────────────────────────────────┐
│                    BACKEND (Node.js + Express)                   │
├──────────────────────────┼───────────────────────────────────────┤
│                          ↓                                       │
│  ┌──────────────────────────────────────────────────┐          │
│  │                  server.js                        │          │
│  │                                                   │          │
│  │  POST /processar-pagamento                       │          │
│  │  POST /mercadopago-webhook                       │          │
│  │  GET  /verificar-pagamento/:orderId              │          │
│  │  POST /atualizar-plano                           │          │
│  └─────────────┬────────────────────┬───────────────┘          │
│                ↓                    ↓                            │
│  ┌─────────────────────┐  ┌─────────────────────┐             │
│  │  firebase-admin.js  │  │   Mercado Pago API  │             │
│  │                     │  │                     │             │
│  │ • saveNewOrder      │  │ • preferences.create│             │
│  │ • updateOrder...    │  │ • payment.get       │             │
│  │ • getOrderStatus    │  │                     │             │
│  │ • updateUserPlan    │  │                     │             │
│  └──────────┬──────────┘  └─────────────────────┘             │
│             ↓                                                    │
└─────────────┼────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    FIREBASE FIRESTORE                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐              ┌──────────────┐                │
│  │   orders     │              │    users     │                │
│  │              │              │              │                │
│  │ • userId     │              │ • email      │                │
│  │ • items      │              │ • name       │                │
│  │ • total      │              │ • plan       │                │
│  │ • planId     │              │ • isActive   │                │
│  │ • status     │              │              │                │
│  │ • paymentId  │              │              │                │
│  └──────────────┘              └──────────────┘                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
              ↑
              │
┌─────────────┴─────────────────────────────────────────────────┐
│                    MERCADO PAGO                                │
├───────────────────────────────────────────────────────────────┤
│                                                                │
│  • Checkout Page (Redirect)                                   │
│  • Payment Processing                                          │
│  • Webhook Notifications                                       │
│                                                                │
└───────────────────────────────────────────────────────────────┘
```

## Fluxo de Pagamento Detalhado

### 1. Seleção de Plano

```
Usuario → PlanosPage.tsx → handleSelectPlan()
    ↓
navigate('/pagamento', { state: { plan } })
    ↓
TelaPagamentoPage.jsx
```

### 2. Processamento de Pagamento

```
Usuario preenche dados → handleSubmitPagamento()
    ↓
paymentService.createPayment(paymentData)
    ↓
POST /processar-pagamento
    ↓
    ├─→ Orders.saveNewOrder() → Firestore (status: pendente)
    ↓
    └─→ mercadopago.preferences.create()
        ↓
        return { preferenceId, initPoint, orderId }
    ↓
window.location.href = initPoint (Checkout MP)
```

### 3. Confirmação de Pagamento

```
Mercado Pago processa pagamento
    ↓
Webhook: POST /mercadopago-webhook
    ↓
    ├─→ mercadopago.payment.get(paymentId)
    ↓
    └─→ Orders.updateOrderStatus(orderId, status)
        ↓
        Firestore atualizado
    ↓
Usuario retorna: /area-socio?payment=success&orderId=xxx
    ↓
useEffect verifica query params
    ↓
paymentService.checkPaymentStatus(orderId)
    ↓
GET /verificar-pagamento/:orderId
    ↓
    └─→ Orders.getOrderStatus(orderId)
        ↓
        if (status === 'pago') {
            updateUserPlan(planId)
        }
    ↓
Modal de confirmação exibido
```

## Componentes e Responsabilidades

### Frontend

#### PlanosPage.tsx
**Responsabilidade**: Listar planos disponíveis
- Exibe todos os planos (exceto Bronze)
- Botão "Assinar Plano" para cada opção
- Redireciona para checkout com dados do plano

#### TelaPagamentoPage.jsx
**Responsabilidade**: Coletar dados de pagamento
- Formulário de dados do cartão
- Validação de campos obrigatórios
- Chamada à API para processar pagamento
- Redirecionamento para Mercado Pago

#### GerenciarAssinaturaPage.jsx
**Responsabilidade**: Gerenciar assinatura atual
- Exibir plano atual e benefícios
- Permitir upgrade (com pagamento)
- Permitir downgrade (gratuito)
- Verificar status de pagamento via query params
- Cancelar assinatura

#### paymentService.ts
**Responsabilidade**: Cliente API
- Abstração das chamadas ao backend
- Tipagem TypeScript
- Tratamento de erros
- Configuração de ambiente

### Backend

#### server.js
**Responsabilidade**: API REST e Webhook
- `POST /processar-pagamento`: Criar pedido e preferência MP
- `POST /mercadopago-webhook`: Receber notificações de status
- `GET /verificar-pagamento/:orderId`: Consultar status
- `POST /atualizar-plano`: Atualizar plano após pagamento

#### firebase-admin.js
**Responsabilidade**: Integração Firestore
- `saveNewOrder`: Salvar novo pedido
- `updateOrderPreference`: Atualizar preferência MP
- `updateOrderStatus`: Atualizar status do pedido
- `getOrderStatus`: Buscar status
- `updateUserPlan`: Atualizar plano do usuário

## Estrutura de Dados

### Order (Firestore)

```typescript
{
  id: string;                    // ID gerado pelo Firestore
  userId: string;                // ID do usuário
  items: [{
    id: string;                  // ID do plano
    title: string;               // Nome do plano
    price: number;               // Preço unitário
    quantity: number;            // Quantidade (sempre 1)
  }];
  total: number;                 // Valor total
  planId: string;                // ID do plano selecionado
  mpPreferenceId: string | null; // ID da preferência MP
  paymentId: string | null;      // ID do pagamento MP
  status: 'pendente' | 'processando' | 'pago' | 'falhou';
  createdAt: Timestamp;
  updatedAt: Timestamp;
  paidAt?: Timestamp;            // Quando foi pago
}
```

### User (Firestore)

```typescript
{
  id: string;
  email: string;
  name: string;
  plan: 'SSQ Bronze' | 'SSQ Prata' | 'SSQ Ouro' | 'SSQ Platina';
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

## Estados de Pagamento

```
┌──────────┐
│ pendente │ ← Pedido criado, aguardando pagamento
└────┬─────┘
     ↓
┌─────────────┐
│ processando │ ← Pagamento sendo processado no MP
└──────┬──────┘
       ↓
  ┌────┴────┐
  ↓         ↓
┌────┐   ┌────────┐
│pago│   │ falhou │
└────┘   └────────┘
  ↓
Plano atualizado
```

## Segurança

### Camadas de Validação

1. **Frontend**: Validação de campos obrigatórios
2. **Backend**: Validação de dados de entrada
3. **Mercado Pago**: Processamento seguro de pagamento
4. **Webhook**: Validação via API do Mercado Pago
5. **Firestore**: Atualização apenas após confirmação

### Prevenção de Fraudes

- Upgrades sempre requerem pagamento real
- Status de pedidos imutável pelo cliente
- Webhook valida status na API do MP
- Logs de todas as transações
- Credenciais em variáveis de ambiente

## Variáveis de Ambiente

### Frontend (.env)
```
VITE_FIREBASE_* → Configuração do Firebase Client
VITE_API_URL → URL do backend
VITE_SUPABASE_* → (Não utilizado para pagamentos)
```

### Backend (.env)
```
FIREBASE_CLIENT_EMAIL → Service Account email
FIREBASE_PRIVATE_KEY → Service Account private key
MERCADOPAGO_ACCESS_TOKEN → Token de produção MP
FRONTEND_URL → URL do frontend (para redirects)
```

## Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | /processar-pagamento | Cria pedido e preferência MP |
| POST | /mercadopago-webhook | Recebe notificações de status |
| GET | /verificar-pagamento/:orderId | Consulta status do pedido |
| POST | /atualizar-plano | Atualiza plano após pagamento |

## Integração Mercado Pago

### Preference Creation
```javascript
mercadopago.preferences.create({
  items: [...],
  payer: { email, name },
  notification_url: webhook_url,
  back_urls: { success, failure, pending },
  external_reference: orderId,
  auto_return: "approved"
})
```

### Payment Verification
```javascript
mercadopago.payment.get(paymentId)
  .then(response => {
    const status = response.body.status;
    // approved, rejected, cancelled, pending
  })
```

## Monitoramento e Logs

### Backend Logs
- Criação de pedidos
- Criação de preferências MP
- Notificações de webhook
- Atualizações de status
- Erros e exceções

### Frontend Logs
- Erros de validação
- Falhas de API
- Estados de carregamento

## Performance

### Otimizações Implementadas
- Validação no frontend antes de API call
- Índices no Firestore para queries rápidas
- Caching de dados do usuário
- Lazy loading de componentes
- Build otimizado com Vite

---

**Sistema totalmente funcional e pronto para produção.**
