# Configuração Firebase Admin SDK

## Passo a Passo

### 1. Acessar Console do Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Selecione seu projeto: `suicyd-squard`
3. Clique no ícone de engrenagem (⚙️) ao lado de "Visão geral do projeto"
4. Selecione "Configurações do projeto"

### 2. Criar Service Account

1. Vá para a aba "Contas de serviço"
2. Clique em "Gerar nova chave privada"
3. Um arquivo JSON será baixado

### 3. Extrair Credenciais

O arquivo JSON baixado contém algo como:

```json
{
  "type": "service_account",
  "project_id": "suicyd-squard",
  "private_key_id": "abc123...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQI...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@suicyd-squard.iam.gserviceaccount.com",
  "client_id": "1234567890",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  ...
}
```

### 4. Adicionar ao .env

Copie os valores e adicione ao arquivo `.env`:

```env
# Firebase Admin SDK
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@suicyd-squard.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nSUA_CHAVE_AQUI\n-----END PRIVATE KEY-----\n"
```

**IMPORTANTE:**
- Mantenha as aspas duplas ao redor da `FIREBASE_PRIVATE_KEY`
- Preserve os `\n` (quebras de linha) na chave
- Não modifique o formato da chave

### 5. Verificar Configuração

Para verificar se está funcionando:

```bash
# Inicie o backend
npm run backend

# Deve aparecer:
# Servidor rodando na porta 3001!
# (sem erros de Firebase)
```

## Permissões Necessárias

### Firestore Database

1. No Console Firebase, vá para "Firestore Database"
2. Se ainda não criou o banco, crie um em modo "Teste" ou "Produção"
3. Configure as regras de segurança:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir acesso autenticado
    match /orders/{orderId} {
      allow read, write: if request.auth != null;
    }

    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Firebase Authentication

1. Vá para "Authentication" no Console
2. Ative o método "Email/Senha"
3. Configure domínios autorizados (localhost e seu domínio de produção)

## Estrutura de Coleções

O sistema criará automaticamente as seguintes coleções:

### Collection: `orders`

```typescript
{
  id: "ordem_123",
  userId: "user_abc",
  items: [
    {
      id: "SSQ Prata",
      title: "Plano SSQ Prata",
      price: 49.90,
      quantity: 1
    }
  ],
  total: 49.90,
  planId: "SSQ Prata",
  mpPreferenceId: "mp_123abc",
  paymentId: "pay_456def",
  status: "pago",
  createdAt: Timestamp,
  updatedAt: Timestamp,
  paidAt: Timestamp
}
```

### Collection: `users`

```typescript
{
  id: "user_abc",
  email: "usuario@email.com",
  name: "Usuário Teste",
  plan: "SSQ Prata",
  isActive: true,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Troubleshooting

### Erro: "Permission Denied"

**Causa**: Service Account sem permissões

**Solução**:
1. Vá para "IAM e administrador" no Google Cloud Console
2. Encontre a service account
3. Adicione papel "Firebase Admin SDK Administrator Service Agent"

### Erro: "Invalid Private Key"

**Causa**: Chave privada formatada incorretamente

**Solução**:
```env
# Errado (sem aspas)
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...

# Correto (com aspas)
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### Erro: "Project not found"

**Causa**: Project ID incorreto

**Solução**:
- Verifique o `VITE_FIREBASE_PROJECT_ID` no `.env`
- Deve ser exatamente: `suicyd-squard`

## Segurança

### ⚠️ NUNCA faça:

- ❌ Commitar o arquivo service account JSON no Git
- ❌ Compartilhar credenciais publicamente
- ❌ Usar a mesma service account em múltiplos ambientes

### ✅ SEMPRE faça:

- ✅ Mantenha o `.env` no `.gitignore`
- ✅ Use service accounts diferentes para dev/prod
- ✅ Rotacione chaves periodicamente
- ✅ Monitore logs de acesso

## Ambientes

### Desenvolvimento

```env
FIREBASE_CLIENT_EMAIL=dev-firebase@suicyd-squard.iam.gserviceaccount.com
```

### Produção

```env
FIREBASE_CLIENT_EMAIL=prod-firebase@suicyd-squard.iam.gserviceaccount.com
```

## Referências

- [Firebase Admin SDK Setup](https://firebase.google.com/docs/admin/setup)
- [Service Accounts](https://cloud.google.com/iam/docs/service-accounts)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
