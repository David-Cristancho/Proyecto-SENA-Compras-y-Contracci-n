INSERT INTO dbo.Roles (Nombre)
SELECT roles.Nombre
FROM (VALUES
    (N'Administrador'),
    (N'UsuarioGestion'),
    (N'UsuarioAprobador'),
    (N'Proveedor'),
    (N'Consulta')
) AS roles(Nombre)
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.Roles AS existente
    WHERE existente.Nombre = roles.Nombre
);
