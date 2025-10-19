# Sistema de Pagamentos - Suicyd Squad

## Visão Geral

Sistema completo de pagamentos integrado com Mercado Pago para gerenciar assinaturas de planos no site da Suicyd Squad.

## Fluxo de Pagamento

1. **Seleção de Plano**: Usuário escolhe um plano na página `/planos` ou `/gerenciar-assinatura`
2. **Tela de Pagamento**: Redireciona para `/pagamento` com dados do plano selecionado
3. **Checkout Mercado Pago**: Sistema cria preferência de pagamento e redireciona para checkout oficial
4. **Processamento**: Webhook recebe notificações de status do pagamento
5. **Confirmação**: Usuário retorna ao site com status do pagamento
6. **Ativação**: Plano é atualizado automaticamente após confirmação do pagamento

## Componentes do Sistema

### Backend (Node.js + Express)

**Arquivo**: `src/backend/server.js`

Endpoints:
- `POST /processar-pagamento` - Cria ordem e preferência de pagamento no Mercado Pago
- `POST /mercadopago-webhook` - Recebe notificações de status de pagamento
- `GET /verificar-pagamento/:orderId` - Consulta status de um pedido
- `POST /atualizar-plano` - Atualiza plano do usuário após pagamento confirmado

**Arquivo**: `src/backend/firebase-admin.js`

Funções do Firestore:
- `saveNewOrder` - Salva novo pedido com status pendente
- `updateOrderPreference` - Atualiza ID da preferência do Mercado Pago
- `updateOrderStatus` - Atualiza status do pedido (pendente/processando/pago/falhou)
- `getOrderStatus` - Busca status de um pedido
- `updateUserPlan` - Atualiza plano do usuário no Firestore

### Frontend (React)

**PlanosPage.tsx** - Página de seleção de planos
- Lista todos os planos disponíveis
- Botão "Assinar Plano" redireciona para tela de pagamento

**TelaPagamentoPage.jsx** - Tela de checkout
- Formulário de dados do cartão (validação básica)
- Integração com API de pagamento
- Redirecionamento para Mercado Pago

**GerenciarAssinaturaPage.jsx** - Gerenciamento de assinatura
- Visualização do plano atual
- Upgrade (com pagamento) ou downgrade (gratuito)
- Verificação de status de pagamento via query params
- Modal de confirmação de pagamento

**paymentService.ts** - Serviço de API
- Abstração das chamadas ao backend
- Tipagem TypeScript
- Tratamento de erros

## Configuração

### 1. Variáveis de Ambiente

Configure as seguintes variáveis no arquivo `.env`:

```env
# Mercado Pago (Backend)
MERCADOPAGO_ACCESS_TOKEN=APP_USR-seu-token-aqui

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Firebase
VITE_FIREBASE_PROJECT_ID=seu-projeto-id
FIREBASE_CLIENT_EMAIL=seu-service-account@email.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nsua-chave-aqui\n-----END PRIVATE KEY-----\n"
```

### 2. Iniciar Backend

```bash
cd src/backend
node server.js
```

O servidor rodará na porta 3001.

### 3. Iniciar Frontend

```bash
npm run dev
```

O frontend rodará na porta 5173.

## Configuração do Webhook

Para receber notificações de pagamento em produção:

1. Acesse o [Dashboard do Mercado Pago](https://www.mercadopago.com.br/developers/panel)
2. Vá em "Suas integrações" > "Webhooks"
3. Configure a URL: `https://seu-dominio.com/mercadopago-webhook`
4. Selecione o evento: "Pagamentos"

## Fluxo de Upgrade de Plano

### Upgrade (Plano Superior)

1. Usuário clica em "Fazer Upgrade" em um plano superior
2. Sistema redireciona para `/pagamento` com dados do plano
3. Usuário preenche dados e confirma
4. Sistema cria preferência no Mercado Pago
5. Redireciona para checkout do Mercado Pago
6. Após pagamento:
   - Sucesso: Retorna para `/area-socio?payment=success&orderId=xxx`
   - Falha: Retorna para `/pagamento?payment=failure&orderId=xxx`
   - Pendente: Retorna para `/area-socio?payment=pending&orderId=xxx`
7. Sistema verifica status e atualiza plano automaticamente

### Downgrade (Plano Inferior)

1. Usuário clica em "Fazer Downgrade" em um plano inferior
2. Sistema mostra modal de confirmação
3. Após confirmação, atualiza plano imediatamente (sem pagamento)

## Segurança

### Validações Implementadas

- **Backend**: Valida todos os campos antes de processar pagamento
- **Frontend**: Validação de campos obrigatórios
- **Firestore**: Requer autenticação para atualizar dados

### Prevenção de Fraudes

- Pagamentos processados exclusivamente via Mercado Pago
- Webhook valida pagamentos consultando API do Mercado Pago
- Status de pedidos armazenados no Firestore (imutável pelo cliente)
- Atualização de plano requer confirmação de pagamento

## Estrutura de Dados

### Pedido (Order)

```typescript
{
  id: string;
  userId: string;
  items: Array<{
    id: string;
    title: string;
    price: number;
    quantity: number;
  }>;
  total: number;
  planId: string;
  mpPreferenceId: string | null;
  paymentId: string | null;
  status: 'pendente' | 'processando' | 'pago' | 'falhou';
  createdAt: Timestamp;
  updatedAt: Timestamp;
  paidAt?: Timestamp;
}
```

## Planos Disponíveis

1. **SSQ Bronze** (Gratuito)
2. **SSQ Prata** (R$ 49,90/mês)
3. **SSQ Ouro** (R$ 79,90/mês)
4. **SSQ Platina** (R$ 129,90/mês)

## Testes

### Testar Pagamento Local

1. Inicie backend e frontend
2. Acesse `/planos`
3. Clique em "Assinar Plano"
4. Preencha dados de teste
5. Será redirecionado para sandbox do Mercado Pago

### Cartões de Teste (Mercado Pago)

- **Aprovado**: 5031 4332 1540 6351
- **Recusado**: 5031 7557 3453 0604
- **Pendente**: 5031 4332 1540 6351 (valor específico)

CVV: qualquer 3 dígitos
Validade: qualquer data futura

## Troubleshooting

### Erro: "Erro ao processar pagamento"

- Verifique se o backend está rodando na porta 3001
- Confirme que o token do Mercado Pago está correto
- Verifique logs do servidor

### Pagamento não atualiza plano

- Verifique se o webhook está configurado corretamente
- Confirme que o Firestore tem permissões corretas
- Verifique logs do webhook no backend

### Modal de pagamento não aparece

- Verifique query params na URL após retorno do Mercado Pago
- Confirme que o orderId está presente
- Verifique console do navegador para erros

## Próximos Passos

- [ ] Implementar cancelamento de assinatura recorrente
- [ ] Adicionar histórico de pagamentos
- [ ] Implementar notificações por email
- [ ] Adicionar PIX como método de pagamento
- [ ] Implementar dashboard administrativo
- [ ] Adicionar testes automatizados
