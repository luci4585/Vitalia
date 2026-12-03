using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Vitalia.Api.Migrations
{
    // Traslada las tablas de Vitalia desde 'public' al esquema 'vitalia' sin recrearlas.
    // Es segura de repetir: si una tabla ya está en 'vitalia' se omite, y si existe en ambos
    // esquemas la migración se detiene con error, sin mover nada más.
    // El historial __EFMigrationsHistory no se mueve aquí: EF lo lee antes de aplicar migraciones,
    // por lo que su traslado es un paso previo (ver Backend/README.md).
    // El esquema 'vitalia' NO se crea aquí: debe existir antes (lo crea un administrador, ver Backend/README.md).
    // Down() mueve tablas de vitalia a public: es solo para revertir en una base local propia.
    // NO debe ejecutarse nunca en una base compartida (por ejemplo, la de Render con KioscoProyect).
    /// <inheritdoc />
    public partial class MoverEsquemaVitalia : Migration
    {
        private const string TablasSql = "ARRAY['Usuarios','Consultas','RegistrosSalud','Antecedentes','Alergias','Medicamentos','Estudios','Vacunas']";

        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql($@"
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY {TablasSql} LOOP
    IF EXISTS (SELECT 1 FROM pg_tables WHERE schemaname = 'public' AND tablename = t) THEN
      IF EXISTS (SELECT 1 FROM pg_tables WHERE schemaname = 'vitalia' AND tablename = t) THEN
        RAISE EXCEPTION 'La tabla % existe en public y en vitalia; no se mueve automaticamente', t;
      END IF;
      EXECUTE format('ALTER TABLE public.%I SET SCHEMA vitalia', t);
    END IF;
  END LOOP;
END $$;");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql($@"
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY {TablasSql} LOOP
    IF EXISTS (SELECT 1 FROM pg_tables WHERE schemaname = 'vitalia' AND tablename = t) THEN
      IF EXISTS (SELECT 1 FROM pg_tables WHERE schemaname = 'public' AND tablename = t) THEN
        RAISE EXCEPTION 'La tabla % existe en public y en vitalia; no se mueve automaticamente', t;
      END IF;
      EXECUTE format('ALTER TABLE vitalia.%I SET SCHEMA public', t);
    END IF;
  END LOOP;
END $$;");
        }
    }
}
