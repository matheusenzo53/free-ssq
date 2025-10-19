# Configuração do Sistema de Email - Suicyd Squad

## ✅ Sistema Implementado

O sistema de formulário de contato foi totalmente implementado e está funcional. As submissões são salvas no banco de dados Supabase automaticamente.

## 📋 O que foi feito

### 1. Banco de Dados
- ✅ Tabela `contact_submissions` criada no Supabase
- ✅ RLS (Row Level Security) configurado
- ✅ Proteção contra spam (limite de 1 submissão por hora por email)
- ✅ Índices para performance otimizada

### 2. Frontend
- ✅ Formulário completo com validação client-side
- ✅ Campos: Nome, Email, Telefone (opcional), Posição, Experiência
- ✅ Estados de loading durante submissão
- ✅ Mensagens de sucesso/erro para o usuário
- ✅ Validação de email e campos obrigatórios
- ✅ Contador de caracteres em tempo real
- ✅ Design responsivo e profissional

### 3. Backend
- ✅ Serviço de submissão via Supabase
- ✅ Validação server-side
- ✅ Proteção contra duplicatas
- ✅ Edge Function preparado para envio de emails

### 4. Edge Function
- ✅ Edge Function `send-contact-email` criado
- ✅ Template HTML profissional para emails
- ✅ CORS configurado corretamente
- ⏳ Aguardando configuração de API key para envio real

---

## 🔧 Próximos Passos: Configurar Envio de Email

### Opção 1: Usar Resend (Recomendado) - GRATUITO até 3000 emails/mês

1. **Criar conta no Resend**
   - Acesse: https://resend.com/signup
   - Faça login com GitHub ou email

2. **Obter API Key**
   - No dashboard, vá em "API Keys"
   - Clique em "Create API Key"
   - Copie a chave que começa com `re_...`

3. **Configurar no Supabase**
   ```bash
   # No terminal, com Supabase CLI instalado:
   supabase secrets set RESEND_API_KEY=sua_chave_aqui
   ```

4. **Verificar domínio (Opcional mas recomendado)**
   - No Resend, vá em "Domains"
   - Adicione seu domínio
   - Configure os registros DNS conforme instruções
   - Use seu domínio no campo `from:` do email

5. **Atualizar Edge Function**
   - Descomente o código de envio de email no arquivo:
     `supabase/functions/send-contact-email/index.ts`
   - Linhas 82-100 (busque por "TODO: Uncomment when Resend API key is configured")

6. **Deploy da função**
   ```bash
   supabase functions deploy send-contact-email
   ```

### Opção 2: Usar SendGrid (Alternativa)

1. **Criar conta no SendGrid**
   - Acesse: https://signup.sendgrid.com/
   - Plano gratuito: 100 emails/dia

2. **Obter API Key**
   - Settings → API Keys → Create API Key

3. **Adaptar Edge Function**
   - Substituir endpoint Resend por SendGrid
   - Endpoint: `https://api.sendgrid.com/v3/mail/send`

---

## 📊 Como Visualizar Submissões

### No Supabase Dashboard:
1. Acesse seu projeto: https://usqakzqywmpmnoaavtnb.supabase.co
2. Vá em "Table Editor"
3. Selecione a tabela `contact_submissions`
4. Veja todas as candidaturas recebidas

### Campos salvos:
- `player_name`: Nome do jogador
- `email`: Email do candidato
- `phone`: Telefone (opcional)
- `position`: Posição escolhida
- `experience`: Texto da experiência
- `status`: Status (pending/processed)
- `created_at`: Data/hora da submissão

---

## 🧪 Testando o Sistema

### Teste Local (sem email real):
1. Acesse a homepage
2. Role até "JUNTE-SE AO TIME"
3. Preencha o formulário
4. Clique em "ENVIAR CANDIDATURA"
5. Você verá mensagem de sucesso
6. A submissão estará salva no Supabase

### Teste com Email (após configurar):
1. Configure a API key conforme instruções acima
2. Envie uma candidatura de teste
3. Verifique a caixa de entrada: ssqsuportemaisde18@gmail.com
4. O email incluirá:
   - Todas as informações do candidato
   - Design profissional com cores do Suicyd Squad
   - Data/hora da submissão

---

## 🛡️ Segurança Implementada

✅ **Proteção contra spam:**
- Limite de 1 submissão por email a cada 1 hora
- Validação de formato de email
- Sanitização de inputs

✅ **Validação de dados:**
- Client-side: Feedback imediato para o usuário
- Server-side: Validação final antes de salvar
- Campos obrigatórios marcados com *

✅ **Rate Limiting:**
- Controle por email
- Timestamp de última submissão
- Mensagem clara quando bloqueado

---

## 📝 Estrutura de Arquivos Criados

```
project/
├── supabase/
│   ├── migrations/
│   │   └── 20250118_contact_submissions.sql    # Tabela do banco
│   └── functions/
│       └── send-contact-email/
│           └── index.ts                          # Edge Function para email
├── src/
│   ├── lib/
│   │   └── supabaseClient.ts                    # Cliente Supabase
│   ├── services/
│   │   └── contactService.ts                    # Lógica de submissão
│   └── pages/
│       └── Homepage.tsx                         # Formulário atualizado
└── EMAIL_SETUP.md                               # Este arquivo
```

---

## 💡 Dicas

1. **Para produção:** Configure um domínio personalizado no Resend
2. **Backup:** Exporte periodicamente as submissões do Supabase
3. **Notificações:** Configure notificações push no Supabase para novos registros
4. **Analytics:** Monitore taxa de conversão do formulário

---

## 🆘 Suporte

Se tiver problemas:
1. Verifique os logs do Edge Function no Supabase Dashboard
2. Confirme que a API key está configurada corretamente
3. Teste a conexão com Resend usando curl
4. Verifique se o email de destino está correto

---

**Status Atual:** ✅ Sistema funcional - Salvando submissões no banco de dados
**Próximo Passo:** Configurar Resend API Key para ativar envio de emails

**Email de destino:** ssqsuportemaisde18@gmail.com
