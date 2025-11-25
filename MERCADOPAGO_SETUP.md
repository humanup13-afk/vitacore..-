# Configuração do Mercado Pago no VitaCore

## 1. Configurar Credenciais do Mercado Pago

### Obter suas credenciais:
1. Acesse: https://www.mercadopago.com.br/developers
2. Vá em "Suas aplicações" → "Criar aplicação"
3. Copie suas credenciais:
   - **Public Key** (para frontend)
   - **Access Token** (para backend)

### Configurar no código:
1. Abra `src/pages/Checkout.tsx`
2. Substitua `'TEST-YOUR-PUBLIC-KEY'` pela sua Public Key:
   ```typescript
   initMercadoPago('YOUR_PUBLIC_KEY_HERE');
   ```

### Configurar Edge Functions:
No Supabase Dashboard:
1. Acesse: Settings → Edge Functions → Secrets
2. Adicione as variáveis:
   ```
   MERCADO_PAGO_ACCESS_TOKEN=seu_access_token_aqui
   FRONTEND_URL=https://seu-dominio.com
   ```

## 2. Deploy das Edge Functions

### Deploy função create-payment:
```bash
npx supabase functions deploy create-payment
```

### Deploy função payment-webhook:
```bash
npx supabase functions deploy payment-webhook
```

## 3. Configurar Webhook no Mercado Pago

1. Acesse: https://www.mercadopago.com.br/developers
2. Vá em "Webhooks"
3. Adicione uma nova URL:
   ```
   https://seu-projeto.supabase.co/functions/v1/payment-webhook
   ```
4. Selecione eventos:
   - ✅ Pagamentos
   - ✅ Chargebacks
   - ✅ Merchant Orders

## 4. Criar Tabela de Assinaturas no Supabase

Execute este SQL no Supabase SQL Editor:

```sql
create table if not exists subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_email text not null,
  plan text not null,
  status text not null,
  expiry_date timestamptz not null,
  payment_id text unique not null,
  amount numeric not null,
  created_at timestamptz default now()
);

alter table subscriptions enable row level security;

create policy "Users can view own subscriptions"
  on subscriptions for select
  to authenticated
  using (user_email = auth.jwt() ->> 'email');
```

## 5. Testar Pagamento

### Modo Teste (Sandbox):
Use cartões de teste do Mercado Pago:
- **Aprovado**: `5031 4332 1540 6351`
- **CVV**: `123`
- **Validade**: Qualquer data futura
- **Nome**: APRO

### Modo Produção:
1. Ative sua conta no Mercado Pago
2. Complete a verificação KYC
3. Substitua as credenciais de teste pelas de produção

## 6. Fluxo de Pagamento

1. Usuário clica em "Finalizar Pagamento"
2. Frontend chama Edge Function `create-payment`
3. Edge Function cria preferência no Mercado Pago
4. Usuário é redirecionado para checkout do Mercado Pago
5. Após pagamento, Mercado Pago notifica webhook
6. Webhook ativa assinatura no banco de dados

## 7. URLs de Retorno

Configure as URLs de retorno no checkout:
- **Sucesso**: `/checkout?status=success`
- **Pendente**: `/checkout?status=pending`
- **Falha**: `/checkout?status=failure`

## 8. Segurança

⚠️ **IMPORTANTE**:
- NUNCA exponha seu Access Token no frontend
- Use sempre HTTPS em produção
- Valide webhooks usando assinatura do Mercado Pago
- Configure rate limiting nas Edge Functions

## 9. Troubleshooting

### Erro: "Public key inválida"
- Verifique se está usando a chave correta (teste vs produção)
- Certifique-se de que a chave não tem espaços

### Erro: "Preference não criada"
- Verifique logs da Edge Function: `npx supabase functions logs create-payment`
- Confirme que o Access Token está correto
- Verifique se o valor é maior que 0

### Webhook não está funcionando
- Teste manualmente: `curl -X POST sua-url-webhook -d '{}'`
- Verifique logs: `npx supabase functions logs payment-webhook`
- Confirme que a URL está acessível publicamente

## 10. Ambiente de Desenvolvimento

Para testar localmente:
```bash
# Inicie as Edge Functions localmente
npx supabase functions serve

# URL local: http://localhost:54321/functions/v1/create-payment
```

Atualize o código do checkout para usar URL local em desenvolvimento.
