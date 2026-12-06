namespace PetCare.Api.Domain;

public sealed class Client
{
    private Client(Guid id, string name, string phone, IReadOnlyCollection<Pet> pets)
    {
        Id = id;
        Name = name;
        Phone = phone;
        Pets = pets;
    }

    public Guid Id { get; }
    public string Name { get; }
    public string Phone { get; }
    public IReadOnlyCollection<Pet> Pets { get; }

    public static bool TryCreate(string? name, string? phone, IReadOnlyCollection<PetInput>? pets,
        out Client? client, out string error)
    {
        client = null;
        if (string.IsNullOrWhiteSpace(name) || name.Trim().Length > 100)
        {
            error = "O nome é obrigatório e deve ter no máximo 100 caracteres.";
            return false;
        }
        if (string.IsNullOrWhiteSpace(phone) || phone.Trim().Length > 20)
        {
            error = "O telefone é obrigatório e deve ter no máximo 20 caracteres.";
            return false;
        }
        if (pets is null || pets.Count > 20 || pets.Any(pet =>
                string.IsNullOrWhiteSpace(pet.Name) || pet.Name.Trim().Length > 60))
        {
            error = "Informe até 20 pets com nomes de até 60 caracteres.";
            return false;
        }

        client = new Client(Guid.NewGuid(), name.Trim(), phone.Trim(),
            pets.Select(pet => new Pet(Guid.NewGuid(), pet.Name.Trim(), pet.Species, pet.Breed?.Trim())).ToArray());
        error = string.Empty;
        return true;
    }
}

public sealed record Pet(Guid Id, string Name, string Species, string? Breed);
public sealed record PetInput(string Name, string Species, string? Breed);
