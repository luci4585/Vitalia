# Vitalia - Backend (ASP.NET Core Web API)

API con C# 13 / .NET 9, Entity Framework Core y MySQL/MariaDB.

## Requisitos
- .NET 9 SDK
- MariaDB o MySQL corriendo (en WAMP: `wampmariadb64`, puerto 3307)

## Configuración
La cadena de conexión está en `Vitalia.Api/appsettings.json`:

```json
"MySql": "Server=localhost;Port=3307;Database=vitalia;User=root;Password=;"
```

Si tu puerto o contraseña son otros, cambialos ahí.

Además, en `appsettings.json` se define el propietario de los registros:

```json
"Propietario": { "UsuarioId": 1 }
```

Es el `Id` del usuario (perfil) dueño de todo el historial. Si falta, es inválido o no existe en la base, la API no arranca. Este valor es provisional: cuando se integre Firebase Authentication, se reemplazará por el usuario autenticado. Hasta entonces, cualquiera que pueda llegar a la API accede a estos datos.

## Ejecutar
```bash
cd Vitalia.Api
dotnet run
```

Al iniciar:
1. Se crean las tablas que falten (migraciones). La migración `HistorialPersonal` renombra `Turnos` a `Consultas` conservando sus datos.
2. Se valida el propietario configurado.
3. En Development se cargan datos ficticios (un perfil, una consulta y un registro).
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
```bash
dotnet ef migrations add NombreDelCambio   # después de cambiar una entidad
dotnet ef database update                  # aplica migraciones a la base
```
(Requiere `dotnet tool install --global dotnet-ef`.)

## Administrar en phpMyAdmin
Abrí phpMyAdmin, elegí la base `vitalia` y vas a ver las tablas `Usuarios`, `Consultas`, `RegistrosSalud`, `Antecedentes`, `Alergias`, `Medicamentos`, `Estudios`, `Vacunas` y `__EFMigrationsHistory`.

## Antes de aplicar la migración HistorialPersonal
Al iniciar, la API aplica la migración `HistorialPersonal` sobre la base existente. Conviene hacer una copia de seguridad de la base `vitalia` antes de arrancar por primera vez.
