# Cidade em Dia

**Plataforma de zeladoria urbana para a cidade de São Paulo.** Moradores registram problemas de infraestrutura (buracos, alagamentos, iluminação, lixo, acessibilidade, arborização), a vizinhança confirma e a gestão pública atualiza o andamento de cada ocorrência.

🔗 **[Acessar a aplicação](https://global-solution-2-sem-psi.vercel.app/)** · 🎥 **[Vídeo de demonstração](https://youtu.be/UiduolQIzhA)** · ⚙️ **[API Java](https://cidade-em-dia-q2dd.onrender.com)** ([repositório](https://github.com/EuThiaguera/cidade-em-dia-api))

> ⏳ A API está hospedada no plano gratuito do Render e "dorme" quando fica sem uso. No primeiro acesso, ela pode levar até 1 minuto para responder.

![CI](https://github.com/Muale-0/cidade-em-dia/actions/workflows/ci.yml/badge.svg)
![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat&logo=vite&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat&logo=springboot&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)

## Telas

| Página inicial | Lista de ocorrências |
| --- | --- |
| ![Página inicial](docs/home.png) | ![Lista de ocorrências](docs/ocorrencias.png) |
| **Detalhe da ocorrência** | **Painel da gestão pública** |
| ![Detalhe da ocorrência com linha do tempo](docs/detalhe.png) | ![Painel da gestão pública](docs/gestao.png) |

## Funcionalidades

- Lista de ocorrências com filtro por status e categoria
- Detalhe de cada ocorrência, com linha do tempo das mudanças de status
- Cadastro e login de moradores
- Registro, edição e exclusão de ocorrências (só por quem registrou)
- Confirmação de ocorrências por outros moradores
- Aviso de ocorrência parecida no mesmo local, com opção de confirmá-la em vez de duplicar
- Painel da gestão pública com o total por status e atualização do andamento
- Layout responsivo (celular, tablet e computador), modo escuro e navegação por teclado

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| React 19 | Construção da interface em componentes |
| TypeScript | Tipagem de props, estados e dados da API |
| Vite 8 | Servidor de desenvolvimento e build |
| Tailwind CSS 4 | Estilização e responsividade |
| React Router DOM 7 | Rotas da aplicação (SPA) |
| React Hook Form 7 | Formulários e validações |
| Fetch API | Chamadas HTTP à API Java, sem bibliotecas extras |
| Oxlint | Verificação do código |
| Vitest | Testes automatizados |
| GitHub Actions | Integração contínua (lint, testes e build) |
| Vercel | Publicação do front-end |

## Integração com a API

O front-end consome uma API REST em Java (Spring Boot), desenvolvida por [Thiago Andrade](https://github.com/EuThiaguera) no repositório [cidade-em-dia-api](https://github.com/EuThiaguera/cidade-em-dia-api). Todas as chamadas passam pela função `requisitar`, em `cidade_em_dia/src/services/api.ts`, que centraliza o tratamento de erros HTTP, as mensagens de validação por campo e a detecção de ocorrências duplicadas.

| Método | Rota da API | Onde é usada |
| --- | --- | --- |
| GET | `/ocorrencias?status=&categoriaId=` | Lista de ocorrências e painel da gestão |
| GET | `/ocorrencias/{id}` | Detalhe da ocorrência |
| GET | `/ocorrencias/{id}/atualizacoes` | Linha do tempo |
| GET | `/ocorrencias/{id}/confirmacoes` | Confirmações e comentários |
| GET | `/categorias` | Filtros e formulário de registro |
| POST | `/ocorrencias` | Registrar ocorrência |
| PUT | `/ocorrencias/{id}` | Editar ocorrência (só quem registrou) |
| DELETE | `/ocorrencias/{id}` | Excluir ocorrência (só quem registrou) |
| POST | `/ocorrencias/{id}/confirmacoes` | Confirmar ocorrência |
| POST | `/ocorrencias/{id}/atualizacoes` | Atualizar status (gestão) |
| POST | `/moradores` | Criar conta |
| POST | `/moradores/login` | Entrar |

A aplicação trata os três estados de cada busca (carregando, erro e lista vazia) e mostra as mensagens de erro devolvidas pela API.

## Como executar

Requisitos: [Node.js](https://nodejs.org/) 20 ou mais recente.

```bash
git clone https://github.com/Muale-0/cidade-em-dia.git
cd cidade-em-dia/cidade_em_dia
npm install
cp .env.example .env.local   # ajuste o endereço da API, se precisar
npm run dev
```

Depois abra o endereço mostrado no terminal (por padrão, http://localhost:5173).

O endereço da API fica na variável de ambiente `VITE_API_URL`. O modelo já aponta para a API publicada no Render; para usar a API local, troque por `http://localhost:8080`. Na Vercel, a mesma variável é configurada no painel do projeto.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Confere os tipos e gera o site final em `dist/` |
| `npm run preview` | Abre o site gerado pelo build |
| `npm run lint` | Verifica o código com o Oxlint |
| `npm test` | Roda os testes automatizados (Vitest) |

## Testes e integração contínua

Os testes automatizados usam o **Vitest** e cobrem as validações de formulário (CPF, e-mail, links), a formatação de datas, as regras de mudança de status e a camada de comunicação com a API (montagem das requisições, tratamento de erros HTTP, campos inválidos e ocorrências duplicadas).

A cada push, o **GitHub Actions** roda o lint, os testes e o build.

## Estrutura de pastas

```
cidade-em-dia/
├── .github/workflows/ci.yml   lint, testes e build a cada push
├── docs/                       capturas de tela
├── README.md
├── integrantes.txt
└── cidade_em_dia/
    ├── index.html
    ├── package.json
    ├── vite.config.ts          configuração do Vite (React + Tailwind)
    ├── vercel.json             faz as rotas funcionarem ao abrir direto pelo endereço
    ├── .env.example            modelo da variável VITE_API_URL
    ├── public/                 favicon
    └── src/
        ├── main.tsx            mapa de rotas
        ├── App.tsx             moldura das páginas (cabeçalho, conteúdo, rodapé)
        ├── assets/             fotos dos integrantes
        ├── css/                entrada do Tailwind e cores do projeto
        ├── components/         componentes reutilizáveis (Botao, Cartao, CartaoOcorrencia...)
        ├── pages/              uma pasta por página
        ├── services/           chamadas à API (api.ts e um arquivo por entidade)
        ├── types/              tipos e interfaces TypeScript
        ├── contexto/           sessão do morador, tema e avisos
        ├── dados/              conteúdo fixo do site (FAQ, integrantes, status)
        └── utils/              formatação e validação
```

## Páginas e rotas

| Rota | Página |
| --- | --- |
| `/` | Home |
| `/integrantes` | Integrantes |
| `/sobre` | Sobre |
| `/faq` | Perguntas frequentes |
| `/contato` | Contato |
| `/ocorrencias` | Lista de ocorrências |
| `/ocorrencias/nova` | Registrar ocorrência |
| `/ocorrencias/:id` | Detalhe da ocorrência |
| `/ocorrencias/:id/editar` | Editar ocorrência (só quem registrou) |
| `/entrar` | Login do morador |
| `/cadastro` | Cadastro de morador |
| `/gestao` | Painel da gestão pública |
| `/gestao/ocorrencias/:id` | Atualização de status |
| qualquer outra | Página não encontrada |

O layout foi conferido em 390 × 844 (celular), 768 × 1024 (tablet) e 1440 × 900 (computador).

## Contexto

Projeto da **Global Solution 2026/2 da FIAP**, tema **CitizenTech**, disciplina **Front-End Design Engineering**, turma **1TDSPH**. Conecta-se aos ODS 9 (Indústria, inovação e infraestrutura), 11 (Cidades e comunidades sustentáveis) e 16 (Paz, justiça e instituições eficazes).

## Equipe

| Integrante | RM | Redes |
| --- | --- | --- |
| Giovanni Lopez Zavam | RM571403 | [GitHub](https://github.com/Giovanni0403) · [LinkedIn](https://www.linkedin.com/in/giovanni-lopez-zavam/) |
| Thiago Andrade Silva Piedade | RM569741 | [GitHub](https://github.com/Euthiaguera) · [LinkedIn](https://www.linkedin.com/in/thiago-andrade-08b2b6321/) |
| Arthur Palacio Alves | RM573441 | [GitHub](https://github.com/ruhtradev10) · [LinkedIn](https://www.linkedin.com/in/arthur-palacio-alves-3911a13b3/) |
| Murilo Martins de Campos | RM572674 | [GitHub](https://github.com/Muale-0) · [LinkedIn](https://www.linkedin.com/in/murilo-martins-de-campos-573727410/) |

## Uso de IA generativa

O assistente Claude (Anthropic) foi usado como apoio no planejamento das etapas, na escrita e na explicação do código do front-end. O conteúdo gerado foi revisado e testado pelo grupo, e o registro detalhado (prompts, o que foi aceito, corrigido ou descartado) está no documento da disciplina Software Engineering and Business Model.

## Contato

| Integrante | E-mail |
| --- | --- |
| Giovanni Lopez Zavam | [rm571403@fiap.com.br](mailto:rm571403@fiap.com.br) |
| Thiago Andrade Silva Piedade | [rm569741@fiap.com.br](mailto:rm569741@fiap.com.br) |
| Arthur Palacio Alves | [rm573441@fiap.com.br](mailto:rm573441@fiap.com.br) |
| Murilo Martins de Campos | [rm572674@fiap.com.br](mailto:rm572674@fiap.com.br) |
