# FlowPay

Desde la raíz ejecuta npm ci y npm run dev. Abre /flowpay/. El libro de pagos local se implementa en ledger.ts. La API NestJS es independiente. Iníciala siguiendo BRAYAN.md. Con el servicio activo prueba en PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:3100/payments -Headers @{'Idempotency-Key'='prueba-1'} -ContentType 'application/json' -Body '{"amount":125}'
Invoke-RestMethod -Uri http://127.0.0.1:3100/payments
```

Repite el POST sin cambiar la clave. Debe devolver duplicate=true y el mismo saldo. Si el importe cambia, devuelve 409. Los montos representan dólares enteros ficticios. Los fallos de red se simulan en la interfaz. El servidor únicamente confirma o rechaza registros.
