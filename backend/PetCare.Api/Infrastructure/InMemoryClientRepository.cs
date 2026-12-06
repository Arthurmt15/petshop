using System.Collections.Concurrent;
using PetCare.Api.Application;
using PetCare.Api.Domain;

namespace PetCare.Api.Infrastructure;

// Demonstration adapter only. Replace with a durable database adapter before production.
public sealed class InMemoryClientRepository : IClientRepository
{
    private readonly ConcurrentDictionary<Guid, Client> _clients = new();

    public Task<IReadOnlyCollection<Client>> ListAsync(CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        return Task.FromResult<IReadOnlyCollection<Client>>(_clients.Values.ToArray());
    }

    public Task AddAsync(Client client, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        if (!_clients.TryAdd(client.Id, client))
            throw new InvalidOperationException("Não foi possível registrar o cliente.");
        return Task.CompletedTask;
    }
}
