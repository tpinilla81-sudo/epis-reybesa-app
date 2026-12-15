# EPIs en Campo (Reybesa - REG-004.03)

Aplicación web móvil (Next.js + Prisma + Neon PostgreSQL) para consulta de EPIs obligatorios y recomendables por operación.

## Puesta en marcha

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Copiar `.env.example` a `.env` y configurar `DATABASE_URL` de Neon y `ADMIN_PIN`.
3. Crear tablas y cargar la matriz `REG-004.03`:
   ```bash
   npx prisma db push
   npm run db:seed
   ```
4. Arrancar en desarrollo:
   ```bash
   npm run dev
   ```
