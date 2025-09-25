# API de Gerenciamento Hospitalar

Esta é uma API RESTful desenvolvida em Node.js com Express e SQLite para gerenciar o cadastro de pacientes, médicos, especialidades e agendamentos de um sistema hospitalar.

## Funcionalidades

-   **Gerenciamento de Especialidades**: CRUD completo para especialidades médicas.
-   **Gerenciamento de Pacientes**: CRUD completo para os dados dos pacientes.
-   **Gerenciamento de Médicos**: CRUD completo para os dados dos médicos, com associação a especialidades.
-   **Gerenciamento de Agendamentos**: CRUD completo para agendamentos, relacionando pacientes e médicos.

## Conceitos Aplicados

-   **Programação Orientada a Objetos**: Utilização de `Classes` (Paciente, Medico), `Herança` (Paciente e Medico herdam de Pessoa), `Encapsulamento` (propriedades privadas) e `Polimorfismo` (método `apresentar` sobrescrito).
-   **API RESTful**: Construção de endpoints seguindo os padrões REST.
-   **Banco de Dados Relacional**: Uso do SQLite para persistência de dados.
-   **Tratamento de Erros**: Uso de blocos `try...catch` nos controllers para garantir a estabilidade da API.

## Pré-requisitos

-   [Node.js](https://nodejs.org/) (versão 14 ou superior)
-   [npm](https://www.npmjs.com/)

## Instalação e Configuração

1.  **Clone o repositório:**

    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd hospital-api
    ```

2.  **Instale as dependências:**

    ```bash
    npm install
    ```

3.  **Crie o banco de dados e as tabelas:**

    Este comando irá criar o arquivo `database/hospital.sqlite` e todas as tabelas necessárias.

    ```bash
    node database/create-tables.js
    ```

## Executando a Aplicação

-   **Modo de Desenvolvimento:**

    Use `nodemon` para reiniciar o servidor automaticamente a cada alteração no código.

    ```bash
    npm run dev
    ```

-   **Modo de Produção:**

    ```bash
    npm start
    ```

O servidor estará rodando em `http://localhost:3000`.

## Endpoints da API

### Especialidades

-   `GET /especialidades`: Lista todas as especialidades.
-   `GET /especialidades/:id`: Busca uma especialidade por ID.
-   `POST /especialidades`: Cria uma nova especialidade.
    -   Corpo da requisição: `{ "nome": "Cardiologia" }`
-   `PUT /especialidades/:id`: Atualiza uma especialidade.
    -   Corpo da requisição: `{ "nome": "Cardiologia Pediátrica" }`
-   `DELETE /especialidades/:id`: Deleta uma especialidade.

### Pacientes

-   `GET /pacientes`: Lista todos os pacientes.
-   `GET /pacientes/:id`: Busca um paciente por ID.
-   `POST /pacientes`: Cria um novo paciente.
    -   Corpo da requisição: `{ "nome": "João da Silva", "cpf": "123.456.789-00", "data_nascimento": "1990-01-15", "endereco": "Rua Exemplo, 123", "telefone": "(11) 98765-4321" }`
-   `PUT /pacientes/:id`: Atualiza um paciente.
-   `DELETE /pacientes/:id`: Deleta um paciente.

### Médicos

-   `GET /medicos`: Lista todos os médicos.
-   `GET /medicos/:id`: Busca um médico por ID.
-   `POST /medicos`: Cria um novo médico.
    -   Corpo da requisição: `{ "nome": "Dra. Ana Souza", "crm": "12345-SP", "especialidade_id": 1 }`
-   `PUT /medicos/:id`: Atualiza um médico.
-   `DELETE /medicos/:id`: Deleta um médico.

### Agendamentos

-   `GET /agendamentos`: Lista todos os agendamentos.
-   `GET /agendamentos/:id`: Busca um agendamento por ID.
-   `POST /agendamentos`: Cria um novo agendamento.
    -   Corpo da requisição: `{ "paciente_id": 1, "medico_id": 1, "data_agendamento": "2024-10-25 10:30:00" }`
-   `PUT /agendamentos/:id`: Atualiza um agendamento.
    -   Corpo da requisição: `{ "paciente_id": 1, "medico_id": 1, "data_agendamento": "2024-10-25 11:00:00", "status": "confirmado" }`
-   `DELETE /agendamentos/:id`: Deleta um agendamento.

## Estrutura do Projeto

```
hospital-api/
├── database/
│   ├── create-tables.js    # Script para criar as tabelas
│   ├── database.js         # Configuração da conexão com o SQLite
│   └── hospital.sqlite     # Arquivo do banco de dados
├── src/
│   ├── controllers/        # Lógica de negócio (interação com o BD)
│   ├── models/             # Classes que representam as entidades
│   ├── routes/             # Definição dos endpoints da API
│   └── app.js              # Configuração principal do Express
├── index.js                # Ponto de entrada da aplicação
├── package.json
└── README.md
```
