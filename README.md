# InstrumenData

Aplicación web para registrar instrumentos con nombre del usuario, nombre del instrumento, número de parte, número de serie y fotografía.

## Tecnologías

- Next.js 16, React 19 y Tailwind CSS
- Neon Postgres mediante `@neondatabase/serverless`
- Vercel Blob para almacenar fotografías
- Despliegue recomendado en Vercel

## Desarrollo local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abrí `http://localhost:3000`.

## Configuración de Vercel

1. Subí el proyecto a GitHub.
2. En Vercel, elegí **Add New → Project** e importá el repositorio.
3. Agregá una integración de Neon desde **Storage → Create Database** o desde **Integrations**.
4. Creá un almacén de **Blob** en Vercel.
5. Conectá el Blob al proyecto para generar `BLOB_READ_WRITE_TOKEN`.
6. Verificá que el proyecto tenga `DATABASE_URL` en **Settings → Environment Variables**.
7. Ejecutá el deployment.

El endpoint `/api/instruments` crea la tabla automáticamente al recibir la primera solicitud si `DATABASE_URL` está disponible. También podés ejecutar manualmente `sql/create_instruments.sql` desde el editor SQL de Neon.

## Variables de entorno

- `DATABASE_URL`: conexión de Neon/Postgres.
- `BLOB_READ_WRITE_TOKEN`: token de Vercel Blob.
