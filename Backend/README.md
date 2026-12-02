# Vitalia - Backend (ASP.NET Core Web API)

API con C# 13 / .NET 9, Entity Framework Core 9 y PostgreSQL.

## Requisitos
- .NET 9 SDK
- PostgreSQL 14 o superior, corriendo en local (puerto 5432)
- Herramienta de EF Core: `dotnet tool install --global dotnet-ef`

## Base de datos local

### 1. Crear la base `vitalia`
Si todavía no existe, creala una sola vez (cambiá `postgres` por tu usuario si usás otro). `psql` pide la contraseña:

```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U postgres -c "CREATE DATABASE vitalia;"
```

Si la base ya existe, no hace falta crearla. Las tablas las crea la migración en el paso 3.

### 2. Configurar la contraseña (sin guardarla en el repositorio)
La cadena de conexión está en `Vitalia.Api/appsettings.json` bajo la clave `ConnectionStrings:Postgres`, con la contraseña vacía:

```json
"Postgres": "Host=localhost;Port=5432;Database=vitalia;Username=postgres;Password="
```

La contraseña real se define en la variable de entorno `ConnectionStrings__Postgres`, que tiene prioridad sobre `appsettings.json`. Para la sesión actual de PowerShell:

```powershell
$env:ConnectionStrings__Postgres = "Host=localhost;Port=5432;Database=vitalia;Username=postgres;Password=TU_CONTRASEÑA"
```

Para que quede guardada para tu usuario de Windows (se aplica a las consolas nuevas):

```powershell
[Environment]::SetEnvironmentVariable("ConnectionStrings__Postgres", "Host=localhost;Port=5432;Database=vitalia;Username=postgres;Password=TU_CONTRASEÑA", "User")
```

No subas la contraseña a `appsettings*.json` ni a ningún otro archivo versionado.

### 3. Aplicar las migraciones
Desde `Backend/Vitalia.Api`:

```powershell
dotnet ef database update
```

Esto crea el esquema completo en una base vacía. La migración inicial es `InicialPostgreSQL`. Al ejecutar la API también se aplican las migraciones pendientes (ver más abajo).

## Configuración del propietario
En `appsettings.json` se define el propietario de los registros:

```json
"Propietario": { "UsuarioId": 1 }
```

Es el `Id` del usuario (perfil) dueño de todo el historial. Si falta, es inválido o no existe en la base, la API no arranca. Este valor es provisional: cuando se integre Firebase Authentication, se reemplazará por el usuario autenticado. Hasta entonces, cualquiera que pueda llegar a la API accede a estos datos.

## Ejecutar
```powershell
cd Vitalia.Api
dotnet run
```

Al iniciar:
1. Se aplican las migraciones pendientes sobre la base `vitalia` (`Database.Migrate()`).
2. En Development, si la base no tiene usuarios, se cargan datos ficticios (un perfil, una consulta y un registro). En una base nueva, el perfil creado tiene `Id = 1`.
3. Se valida que el propietario configurado (`Propietario:UsuarioId`) exista.
4. Se abre Swagger en `http://localhost:5134/swagger`.

## Endpoints
| Recurso | Ruta | Operaciones |
|---|---|---|
| Mi perfil | `/api/Usuarios/perfil` | GET, PUT |
| Consultas médicas | `/api/Consultas` | GET, GET `{id}`, POST, PUT `{id}`, DELETE `{id}` |
| Signos vitales | `/api/RegistrosSalud` | GET, GET `{id}`, POST, PUT `{id}`, DELETE `{id}` |
| Antecedentes | `/api/Antecedentes` | GET, GET `{id}`, POST, PUT `{id}`, DELETE `{id}` |
| Alergias | `/api/Alergias` | GET, GET `{id}`, POST, PUT `{id}`, DELETE `{id}` |
| Medicamentos | `/api/Medicamentos` | GET, GET `{id}`, POST, PUT `{id}`, DELETE `{id}` |
| Estudios | `/api/Estudios` | GET, GET `{id}`, POST, PUT `{id}`, DELETE `{id}` |
| Vacunas | `/api/Vacunas` | GET, GET `{id}`, POST, PUT `{id}`, DELETE `{id}` |

Todas las rutas de registros filtran por el propietario configurado. Los datos enviados no incluyen `Id` ni `UsuarioId`: el backend los asigna.

## Comandos útiles de EF Core
Desde `Backend/Vitalia.Api`:

```powershell
dotnet ef migrations list                  # lista las migraciones y su estado
dotnet ef migrations script                # genera el SQL de PostgreSQL sin tocar la base
dotnet ef database update                  # aplica las migraciones pendientes
dotnet ef migrations add NombreDelCambio   # después de cambiar una entidad
```

`migrations list` y `database update` se conectan a la base usando la cadena de conexión configurada.

## Migraciones anteriores (MySQL)
Las migraciones de la época MySQL/MariaDB ya no forman parte del proyecto. Se conservan como historial en `Backend/Archivo/MigracionesMySQL/` (ver el `LEEME.md` de esa carpeta). No son compatibles con PostgreSQL y no se aplican.
