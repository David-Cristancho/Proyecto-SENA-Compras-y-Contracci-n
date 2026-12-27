# API de Compras y Contratación

API ASP.NET Core en C# (.NET 10). Angular se comunica con esta API por HTTP; solo el backend contiene el código de conexión a Azure SQL.

## Ejecutar localmente

Desde la raíz del repositorio:

```powershell
dotnet run --project .\backend\ComprasContratacion.Api.csproj --urls http://localhost:5000
```

La primera ejecución restaura los paquetes NuGet. La API inicia en `http://localhost:5000`.

## Rutas iniciales

- `GET /api/health`: comprueba que la API está activa; no necesita Azure SQL.
- `GET /api/health/database`: abre una conexión a Azure SQL y ejecuta `SELECT 1`.

Prueba la API desde otra terminal:

```powershell
Invoke-RestMethod http://localhost:5000/api/health
```

## Configurar Azure SQL localmente

Guarda la cadena de conexión fuera del repositorio con .NET User Secrets:

```powershell
dotnet user-secrets set "ConnectionStrings:AzureSql" "Server=tcp:TU_SERVIDOR.database.windows.net,1433;Initial Catalog=ComprasContratacion;User ID=TU_USUARIO;Password=TU_CLAVE;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;" --project .\backend\ComprasContratacion.Api.csproj
```

No escribas la cadena en `appsettings.json`, no la subas a Git ni la compartas en el chat. Azure SQL también debe permitir la conexión desde tu IP pública en su firewall.

Luego prueba:

```powershell
Invoke-RestMethod http://localhost:5000/api/health/database
```

La respuesta `503` indica que la API no pudo conectarse; revisa User Secrets, credenciales, firewall y acceso de red.

## Siguiente etapa

Los endpoints de negocio (requisiciones, proveedores, cotizaciones, aprobaciones y órdenes/contratos) todavía no están implementados. Se agregarán por módulos. La creación y lectura de registros debe quedar protegida por autenticación y autorización antes de conectarse con las pantallas.
