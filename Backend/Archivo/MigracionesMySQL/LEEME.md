# Migraciones MySQL/MariaDB (archivo histórico)

Estas migraciones se generaron cuando Vitalia usaba MySQL/MariaDB con Pomelo.EntityFrameworkCore.MySql.

- **No forman parte del proyecto**: esta carpeta está fuera de `Vitalia.Api/`, por lo que no se compila ni se aplica.
- **No son compatibles con PostgreSQL**: usan tipos y anotaciones de MySQL (`longtext`, `datetime(6)`, `tinyint(1)`, `MySql:*`).
- Se conservan solo como historial del proyecto. La migración activa para PostgreSQL es `Vitalia.Api/Migrations/*_InicialPostgreSQL`.
