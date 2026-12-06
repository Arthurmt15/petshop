using PetCare.Api.Domain;

namespace PetCare.Api.Application;

public sealed record CreateClientRequest(string? Name, string? Phone, IReadOnlyCollection<PetInput>? Pets);
public sealed record ClientResponse(Guid Id, string Name, string Phone, IReadOnlyCollection<Pet> Pets);
public sealed record Result<T>(T? Value, string? Error)
{
    public bool IsSuccess => Error is null;
    public static Result<T> Success(T value) => new(value, null);
    public static Result<T> Failure(string error) => new(default, error);
}

public interface IClientRepository
{
    Task<IReadOnlyCollection<Client>> ListAsync(CancellationToken cancellationToken);
    Task AddAsync(Client client, CancellationToken cancellationToken);
}

public sealed class ClientService(IClientRepository repository)
{
    public Task<IReadOnlyCollection<Client>> ListAsync(CancellationToken cancellationToken) =>
        repository.ListAsync(cancellationToken);

    public async Task<Result<ClientResponse>> CreateAsync(CreateClientRequest request, CancellationToken cancellationToken)
    {
        if (!Client.TryCreate(request.Name, request.Phone, request.Pets, out var client, out var error))
            return Result<ClientResponse>.Failure(error);
        await repository.AddAsync(client!, cancellationToken);
        return Result<ClientResponse>.Success(new ClientResponse(client!.Id, client.Name, client.Phone, client.Pets));
    }
}
