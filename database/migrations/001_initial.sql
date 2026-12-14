CREATE TABLE Roles (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Usuarios (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Documento NVARCHAR(30) NOT NULL UNIQUE,
    Nombre NVARCHAR(150) NOT NULL,
    Correo NVARCHAR(150) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(256) NOT NULL,
    RolId INT NOT NULL,
    Activo BIT NOT NULL DEFAULT 1,
    CreadoEl DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_Usuarios_Roles FOREIGN KEY (RolId) REFERENCES Roles(Id)
);

CREATE TABLE Proveedores (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nit NVARCHAR(30) NOT NULL UNIQUE,
    Nombre NVARCHAR(150) NOT NULL,
    Correo NVARCHAR(150) NULL,
    Telefono NVARCHAR(30) NULL,
    Direccion NVARCHAR(255) NULL,
    Activo BIT NOT NULL DEFAULT 1,
    CreadoEl DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE Requisiciones (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Numero NVARCHAR(30) NOT NULL UNIQUE,
    SolicitanteId INT NOT NULL,
    Area NVARCHAR(100) NOT NULL,
    Justificacion NVARCHAR(1000) NOT NULL,
    Estado NVARCHAR(30) NOT NULL
        CONSTRAINT CK_Requisiciones_Estado CHECK (
            Estado IN ('Borrador', 'Pendiente', 'Aprobada', 'Rechazada', 'Anulada')
        ),
    CreadoEl DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    ActualizadoEl DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_Requisiciones_Usuarios FOREIGN KEY (SolicitanteId) REFERENCES Usuarios(Id)
);

CREATE TABLE RequisicionDetalles (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    RequisicionId INT NOT NULL,
    Descripcion NVARCHAR(255) NOT NULL,
    Unidad NVARCHAR(30) NOT NULL,
    Cantidad DECIMAL(18,3) NOT NULL,
    CONSTRAINT CK_RequisicionDetalles_Cantidad CHECK (Cantidad > 0),
    CONSTRAINT FK_RequisicionDetalles_Requisiciones
        FOREIGN KEY (RequisicionId) REFERENCES Requisiciones(Id)
);

CREATE TABLE Cotizaciones (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Numero NVARCHAR(30) NOT NULL UNIQUE,
    RequisicionId INT NOT NULL,
    ProveedorId INT NOT NULL,
    ValorTotal DECIMAL(18,2) NOT NULL,
    FechaVigencia DATE NOT NULL,
    Estado NVARCHAR(30) NOT NULL
        CONSTRAINT CK_Cotizaciones_Estado CHECK (
            Estado IN ('Registrada', 'Pendiente', 'Aprobada', 'Rechazada', 'Anulada')
        ),
    Observaciones NVARCHAR(1000) NULL,
    CreadoEl DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_Cotizaciones_Requisiciones FOREIGN KEY (RequisicionId) REFERENCES Requisiciones(Id),
    CONSTRAINT FK_Cotizaciones_Proveedores FOREIGN KEY (ProveedorId) REFERENCES Proveedores(Id)
);

CREATE TABLE CotizacionDetalles (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    CotizacionId INT NOT NULL,
    RequisicionDetalleId INT NOT NULL,
    Descripcion NVARCHAR(255) NOT NULL,
    Cantidad DECIMAL(18,3) NOT NULL,
    ValorUnitario DECIMAL(18,2) NOT NULL,
    CONSTRAINT CK_CotizacionDetalles_Cantidad CHECK (Cantidad > 0),
    CONSTRAINT CK_CotizacionDetalles_Valor CHECK (ValorUnitario >= 0),
    CONSTRAINT FK_CotizacionDetalles_Cotizaciones
        FOREIGN KEY (CotizacionId) REFERENCES Cotizaciones(Id),
    CONSTRAINT FK_CotizacionDetalles_RequisicionDetalles
        FOREIGN KEY (RequisicionDetalleId) REFERENCES RequisicionDetalles(Id)
);

CREATE TABLE Aprobaciones (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    TipoEntidad NVARCHAR(30) NOT NULL
        CONSTRAINT CK_Aprobaciones_Tipo CHECK (TipoEntidad IN ('Requisicion', 'Cotizacion')),
    EntidadId INT NOT NULL,
    AprobadorId INT NOT NULL,
    Decision NVARCHAR(30) NOT NULL
        CONSTRAINT CK_Aprobaciones_Decision CHECK (Decision IN ('Aprobada', 'Rechazada')),
    Comentario NVARCHAR(1000) NULL,
    CreadoEl DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_Aprobaciones_Usuarios FOREIGN KEY (AprobadorId) REFERENCES Usuarios(Id)
);

CREATE TABLE Contratos (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Numero NVARCHAR(30) NOT NULL UNIQUE,
    CotizacionId INT NOT NULL UNIQUE,
    FechaInicio DATE NOT NULL,
    FechaFin DATE NOT NULL,
    ValorTotal DECIMAL(18,2) NOT NULL,
    Estado NVARCHAR(30) NOT NULL
        CONSTRAINT CK_Contratos_Estado CHECK (
            Estado IN ('Borrador', 'Activo', 'Finalizado', 'Anulado')
        ),
    DocumentoRuta NVARCHAR(500) NULL,
    CreadoEl DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_Contratos_Fecha CHECK (FechaFin >= FechaInicio),
    CONSTRAINT FK_Contratos_Cotizaciones FOREIGN KEY (CotizacionId) REFERENCES Cotizaciones(Id)
);

CREATE TABLE OrdenesCompra (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Numero NVARCHAR(30) NOT NULL UNIQUE,
    CotizacionId INT NOT NULL UNIQUE,
    Estado NVARCHAR(30) NOT NULL
        CONSTRAINT CK_OrdenesCompra_Estado CHECK (
            Estado IN ('Emitida', 'Anulada', 'Recibida')
        ),
    FechaEmision DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    DocumentoRuta NVARCHAR(500) NULL,
    CONSTRAINT FK_OrdenesCompra_Cotizaciones FOREIGN KEY (CotizacionId) REFERENCES Cotizaciones(Id)
);

CREATE INDEX IX_Requisiciones_Estado ON Requisiciones(Estado);
CREATE INDEX IX_Cotizaciones_RequisicionId ON Cotizaciones(RequisicionId);
CREATE INDEX IX_Cotizaciones_ProveedorId ON Cotizaciones(ProveedorId);
CREATE INDEX IX_Aprobaciones_Entidad ON Aprobaciones(TipoEntidad, EntidadId);
