![projeto-node](./capa.jpeg)

# Portfólio CRUD Fullstack

Aplicação web fullstack para gerenciamento de projetos (**Create, Read, Update, Delete**), integrada a um banco de dados relacional e construída com foco em boas práticas de segurança e organização de código.

## Tecnologias Utilizadas

- **Banco de Dados:** PostgreSQL (`portifolio_crud`, tabela `projetos`) + pgAdmin 4
- **Backend:** Node.js, Express, `pg` (Pool), `dotenv`, `helmet`, `cors`, `express-rate-limit`
- **Frontend:** React + Vite (`fetch` API, `useState`, `useEffect`)
- **Testes de API & Versionamento:** Thunder Client, Git e GitHub (via VS Code)

## O Que Foi Feito

1. **Banco de Dados:** Modelagem e criação do banco `portifolio_crud` e da tabela `projetos` (`id`, `titulo`, `descricao`, `status`, `criado_em`).
2. **API REST Segura:** Implementação das rotas `GET`, `POST`, `PUT` e `DELETE` em `/projetos` com validação de entradas, tratamento de erros HTTP (`200`, `201`, `400`, `404`, `500`) e consultas SQL parametrizadas (`$1`, `$2`).
3. **Camada de Segurança:** Proteção de cabeçalhos HTTP com `helmet`, restrição de origem via `cors`, limitação de requisições com `express-rate-limit`, limite de payload JSON e isolamento de credenciais em `.env`.
4. **Interface React:** Construção da interface completa para listar, cadastrar, editar inline e excluir projetos em tempo real, refletindo as alterações persistidas no banco.
5. **Versionamento Seguro:** Configuração de `.gitignore` e `.env.example` para manter `node_modules/` e variáveis sensíveis fora do repositório.

## Principais Aprendizados

- **Separação de responsabilidades e persistência:** O React gerencia apenas o estado visual temporário em memória, enquanto o PostgreSQL atua como fonte da verdade via API REST.
- **Comunicação Frontend ↔ Backend:** Alinhamento de URLs e portas (`5173` no Vite e `3000` na API), configuração de `CORS_ORIGIN` e envio de JSON com `Content-Type`.
- **Ciclo de vida e escopo no React:** Uso correto de `useEffect` para carregamento inicial e organização de funções de evento (`POST`, `PUT`, `DELETE`) no escopo do componente.
- **Depuração prática:** Uso do DevTools (`Console` e `Network`) e do Thunder Client para isolar falhas entre frontend, API e banco de dados.
- **Segurança desde o início:** Prevenção contra SQL Injection com queries parametrizadas e controle de arquivos sensíveis antes do commit no Git.

# Portfólio CRUD Fullstack

Aplicação web fullstack para gerenciamento de projetos (**Create, Read, Update, Delete**), integrada a um banco de dados relacional e construída com foco em boas práticas de segurança e organização de código.

## Tecnologias Utilizadas

- **Banco de Dados:** PostgreSQL (`portifolio_crud`, tabela `projetos`) + pgAdmin 4
- **Backend:** Node.js, Express, `pg` (Pool), `dotenv`, `helmet`, `cors`, `express-rate-limit`
- **Frontend:** React + Vite (`fetch` API, `useState`, `useEffect`)
- **Testes de API & Versionamento:** Thunder Client, Git e GitHub (via VS Code)

## O Que Foi Feito

1. **Banco de Dados:** Modelagem e criação do banco `portifolio_crud` e da tabela `projetos` (`id`, `titulo`, `descricao`, `status`, `criado_em`).
2. **API REST Segura:** Implementação das rotas `GET`, `POST`, `PUT` e `DELETE` em `/projetos` com validação de entradas, tratamento de erros HTTP (`200`, `201`, `400`, `404`, `500`) e consultas SQL parametrizadas (`$1`, `$2`).
3. **Camada de Segurança:** Proteção de cabeçalhos HTTP com `helmet`, restrição de origem via `cors`, limitação de requisições com `express-rate-limit`, limite de payload JSON e isolamento de credenciais em `.env`.
4. **Interface React:** Construção da interface completa para listar, cadastrar, editar inline e excluir projetos em tempo real, refletindo as alterações persistidas no banco.
5. **Versionamento Seguro:** Configuração de `.gitignore` e `.env.example` para manter `node_modules/` e variáveis sensíveis fora do repositório.

## Principais Aprendizados

- **Separação de responsabilidades e persistência:** O React gerencia apenas o estado visual temporário em memória, enquanto o PostgreSQL atua como fonte da verdade via API REST.
- **Comunicação Frontend ↔ Backend:** Alinhamento de URLs e portas (`5173` no Vite e `3000` na API), configuração de `CORS_ORIGIN` e envio de JSON com `Content-Type`.
- **Ciclo de vida e escopo no React:** Uso correto de `useEffect` para carregamento inicial e organização de funções de evento (`POST`, `PUT`, `DELETE`) no escopo do componente.
- **Depuração prática:** Uso do DevTools (`Console` e `Network`) e do Thunder Client para isolar falhas entre frontend, API e banco de dados.
- **Segurança desde o início:** Prevenção contra SQL Injection com queries parametrizadas e controle de arquivos sensíveis antes do commit no Git.
