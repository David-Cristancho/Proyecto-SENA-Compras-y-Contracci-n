# Base de datos

La base de datos Azure SQL respalda el flujo de Compras y Contratación. El esquema inicial está en `database/migrations/001_initial.sql`.

## Tablas

- `Roles` y `Usuarios`: identidad de los usuarios y sus roles.
- `Proveedores`: datos de contacto de proveedores.
- `Requisiciones` y `RequisicionDetalles`: solicitudes internas de compra y sus ítems.
- `Cotizaciones` y `CotizacionDetalles`: ofertas asociadas a requisiciones.
- `Aprobaciones`: historial de decisiones de aprobación.
- `Contratos`: contratos asociados a cotizaciones.
- `OrdenesCompra`: órdenes emitidas desde cotizaciones.

## Convenciones

- Las migraciones numeradas se aplican una sola vez y en orden a una base nueva.
- Los datos de referencia se mantienen aparte en `database/seeds/`; los seeds deben ser seguros de volver a ejecutar.
- Las consultas de verificación se guardan en `database/queries/`.
- No se versionan contraseñas, tokens ni cadenas de conexión con secretos.

Consulta `README.md` para conectarte con `sqlcmd` y ejecutar los scripts desde PowerShell.
