SELECT DB_NAME() AS BaseDatosActual;
GO

SELECT
    esquema.name AS Esquema,
    tabla.name AS Tabla
FROM sys.tables AS tabla
JOIN sys.schemas AS esquema ON esquema.schema_id = tabla.schema_id
WHERE tabla.is_ms_shipped = 0
ORDER BY esquema.name, tabla.name;
GO

SELECT Id, Nombre
FROM dbo.Roles
ORDER BY Id;
GO
