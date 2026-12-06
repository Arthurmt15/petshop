using Microsoft.AspNetCore.RateLimiting;
using PetCare.Api.Application;
using PetCare.Api.Infrastructure;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddProblemDetails();
builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
{
    var origins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
    if (builder.Environment.IsDevelopment() && origins.Length == 0)
        origins = ["http://localhost:4200", "https://localhost:4200"];
    policy.WithOrigins(origins).WithMethods("GET", "POST", "PUT", "DELETE")
        .WithHeaders("Content-Type", "Authorization").SetPreflightMaxAge(TimeSpan.FromMinutes(10));
}));
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddFixedWindowLimiter("api", limiter =>
    {
        limiter.PermitLimit = 100;
        limiter.Window = TimeSpan.FromMinutes(1);
        limiter.QueueLimit = 0;
        limiter.AutoReplenishment = true;
    });
});
builder.Services.AddSingleton<IClientRepository, InMemoryClientRepository>();
builder.Services.AddScoped<ClientService>();
var app = builder.Build();
app.UseExceptionHandler();
app.UseHttpsRedirection();
app.UseCors();
app.UseRateLimiter();
app.MapGet("/health", () => Results.Ok(new { status = "healthy" })).AllowAnonymous();
var clients = app.MapGroup("/api/v1/clients").RequireRateLimiting("api");
clients.MapGet("/", async (ClientService service, CancellationToken cancellationToken) =>
    Results.Ok(await service.ListAsync(cancellationToken)));
clients.MapPost("/", async (CreateClientRequest request, ClientService service, CancellationToken cancellationToken) =>
{
    var result = await service.CreateAsync(request, cancellationToken);
    return result.IsSuccess
        ? Results.Created($"/api/v1/clients/{result.Value!.Id}", result.Value)
        : Results.ValidationProblem(new Dictionary<string, string[]> { ["client"] = [result.Error!] });
});
app.Run();

public partial class Program { }
