# PetCare — gestão inteligente

Aplicação de gestão para petshop, com painel responsivo em Angular e API em ASP.NET Core.

## Executar

Requisitos: Node.js 24.15+ (ou 22.22.3+), npm e .NET SDK 10.

```sh
npm install
npm start
```

O painel abre em `http://localhost:4200`. Para iniciar a API:

```sh
dotnet run --project backend/PetCare.Api
```

API disponível em `https://localhost:.../api/v1/clients`. A lista de origens CORS deve ser configurada em `Cors:AllowedOrigins` para ambientes de implantação.

## O que está implementado

- Painel responsivo com indicadores, faturamento visualizado, agenda, clientes e alertas de estoque.
- Navegação para agenda, clientes/pets, serviços, estoque, vendas e relatórios.
- Busca local de clientes e cadastro demonstrativo de agendamentos (memória do navegador; não persiste ao recarregar).
- API versionada de clientes com validação no domínio, camada de aplicação e repositório substituível.
- CORS restritivo, HTTPS redirection, rate limiting, tratamento de erros via Problem Details, limites de entrada e cancelamento de requisições.

## Antes de produção

A tela usa dados ilustrativos e as áreas de serviços, vendas e relatórios ainda são placeholders. O repositório da API é em memória e não persiste dados. Não há autenticação/autorização, banco de dados, auditoria, testes automatizados, gestão de segredos ou integração real Angular/API; esses itens são obrigatórios antes de armazenar dados de clientes. Configure identidade com autorização por papel, banco com migrações e backup, proteção de dados pessoais conforme LGPD, logs sem dados sensíveis, HTTPS e origens CORS explícitas. Nunca trate os dados demonstrativos como registros reais.

## Validação local

```sh
npm run build
npm audit
dotnet build backend/PetCare.Api/PetCare.Api.csproj
```

Ainda não há projeto de testes automatizados; não considere o build como substituto para testes funcionais ou de segurança.
# petshop
