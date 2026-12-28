# Proyecto-SENA-Compras-y-Contracci-n

Sistema web de Compras y Contratación del programa SENA ADSO, ficha 3389018. El proyecto busca centralizar el ciclo de adquisiciones: requisiciones, proveedores, cotizaciones, aprobaciones y órdenes de compra.

## Estructura del repositorio

```text
frontend/      Aplicación web Angular
backend/       API ASP.NET Core en C# y conexión a Azure SQL
database/
  migrations/  Cambios versionados al esquema
  seeds/       Datos iniciales de referencia
  queries/     Consultas para validar y administrar la base
docs/          Documentación técnica
```

El frontend y el backend se ejecutan por separado. La API es la única que se conecta a Azure SQL; Angular se comunica con ella por HTTP.

### Iniciar el backend

Consulta [backend/README.md](backend/README.md) para ejecutar la API y configurar Azure SQL mediante .NET User Secrets.

## Azure SQL

- Servidor: `sql-spaincentral-25f61b.database.windows.net`
- Base de datos: `ComprasContratacion`
- Región: Spain Central
- Nivel actual: Basic, 2 GB

No guardes contraseñas ni cadenas de conexión con credenciales en el repositorio. `sqlcmd` pedirá la contraseña si se omite `-P`.

### Conectarse y consultar desde PowerShell

Instala `sqlcmd` si aún no está disponible y abre una terminal nueva. Desde la raíz del repositorio:

```powershell
sqlcmd -S tcp:sql-spaincentral-25f61b.database.windows.net `
  -d ComprasContratacion -U sqladmin -N
```

En el prompt de `sqlcmd`, ejecuta consultas y termina cada lote con `GO` en una línea separada:

```sql
SELECT DB_NAME() AS BaseDatos;
SELECT name FROM sys.tables WHERE is_ms_shipped = 0 ORDER BY name;
SELECT Id, Nombre FROM dbo.Roles ORDER BY Id;
GO
```

Para salir, escribe `QUIT`. También puedes ejecutar los scripts de consulta versionados:

```powershell
sqlcmd -S tcp:sql-spaincentral-25f61b.database.windows.net `
  -d ComprasContratacion -U sqladmin -N -b `
  -i .\database\queries\validate.sql
```

Si la conexión falla con un error DNS, valida primero `Resolve-DnsName` y después la conectividad al puerto 1433. El firewall de Azure también debe permitir la IP pública desde la que te conectas.

### Scripts de base de datos

- `database/migrations/001_initial.sql`: crea las tablas e índices en una base vacía. Es una migración inicial y no debe volver a ejecutarse sobre una base ya creada.
- `database/seeds/001_roles.sql`: inserta los roles de referencia y se puede ejecutar más de una vez.
- `database/queries/validate.sql`: muestra la base actual, tablas y roles.

Para aplicar los roles iniciales a la base existente:

```powershell
sqlcmd -S tcp:sql-spaincentral-25f61b.database.windows.net `
  -d ComprasContratacion -U sqladmin -N -b `
  -i .\database\seeds\001_roles.sql
```
