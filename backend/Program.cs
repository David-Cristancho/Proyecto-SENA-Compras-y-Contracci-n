using ComprasContratacion.Api.Infrastructure;
using ComprasContratacion.Api.Features.Requisitions;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        var frontendOrigin = builder.Configuration["Frontend:Origin"] ?? "http://localhost:4200";
        policy.WithOrigins(frontendOrigin)
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});
builder.Services.AddSingleton<IAzureSqlHealthCheck, AzureSqlHealthCheck>();
builder.Services.AddScoped<IRequisitionService, RequisitionService>();

var app = builder.Build();

app.UseCors("Frontend");
app.MapControllers();

app.Run();

public partial class Program { }
