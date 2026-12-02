using Microsoft.EntityFrameworkCore;
using Vitalia.Api.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. Servicios: controladores (API), Swagger y la conexión a PostgreSQL.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var connectionString = builder.Configuration.GetConnectionString("Postgres");
if (string.IsNullOrWhiteSpace(connectionString))
{
    throw new InvalidOperationException(
        "Falta 'ConnectionStrings:Postgres'. Configurala con la variable de entorno ConnectionStrings__Postgres (ver Backend/README.md).");
}
builder.Services.AddDbContext<VitaliaDbContext>(options =>
    options.UseNpgsql(connectionString));

// Propietario: Id del usuario dueño de todos los registros. Sin él la API no arranca.
var propietarioId = builder.Configuration.GetValue<int>("Propietario:UsuarioId");
if (propietarioId <= 0)
{
    throw new InvalidOperationException(
        "Falta 'Propietario:UsuarioId' en appsettings.json. Debe ser el Id de un usuario existente.");
}
builder.Services.AddSingleton(new Propietario(propietarioId));

var app = builder.Build();

// 2. Al iniciar: crea las tablas que falten y, en desarrollo, carga datos de prueba.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<VitaliaDbContext>();
    db.Database.Migrate();

    if (app.Environment.IsDevelopment())
    {
        DatosDePrueba.Cargar(db);
    }

    // Comprobamos que el propietario configurado exista. No se elige otro usuario automáticamente.
    if (!db.Usuarios.Any(u => u.Id == propietarioId))
    {
        throw new InvalidOperationException(
            $"'Propietario:UsuarioId' = {propietarioId} no corresponde a ningún usuario existente.");
    }
}

// 3. Pipeline HTTP: Swagger para probar los endpoints desde el navegador.
app.UseSwagger();
app.UseSwaggerUI();

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
