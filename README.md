# SCI Growth Command Center Nordeste

Dashboard estrategico para prospeccao e gestao comercial de escritorios de contabilidade no Nordeste, criado como prototipo visual para uma revenda da SCI Sistemas Contabeis.

O projeto apresenta KPIs comerciais, mapa de oportunidade, ranking de cidades, funil de vendas, forecast de MRR, analise de concorrencia e uma base demonstrativa de escritorios.

## Tecnologias

- React
- TypeScript
- Vite
- CSS puro
- Lucide React
- Recharts

## Requisitos

Antes de rodar o projeto, instale:

- Node.js 18 ou superior
- npm

Para verificar se ja esta instalado:

```bash
node -v
npm -v
```

## Como Rodar Localmente

Clone o repositorio:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd NOME_DA_PASTA
```

Instale as dependencias:

```bash
npm install
```

Rode o servidor de desenvolvimento:

```bash
npm run dev
```

Abra no navegador:

```bash
http://127.0.0.1:5173
```

Se a porta `5173` estiver ocupada, o Vite pode sugerir outra porta no terminal.

## Scripts Disponiveis

Rodar em ambiente de desenvolvimento:

```bash
npm run dev
```

Gerar build de producao:

```bash
npm run build
```

Visualizar o build localmente:

```bash
npm run preview
```

## Estrutura Do Projeto

```text
.
├── index.html
├── package.json
├── package-lock.json
├── src
│   ├── App.tsx
│   └── styles.css
└── README.md
```

## Observacao Sobre Os Dados

Os dados exibidos no dashboard sao demonstrativos e servem para validar o conceito visual e a experiencia de uso.

Alguns totais de mercado por estado foram baseados em pesquisa publica do CFC, mas nomes de escritorios, CNPJs, contatos, MRR e status comerciais sao ficticios.

Para uso real, a base deve ser substituida por dados de CRM, CNPJ/Receita Federal, Power BI ou outra fonte comercial confiavel.

## Boas Praticas De Git

A pasta `node_modules` nao deve ser enviada para o GitHub. Ela e recriada automaticamente quando alguem roda:

```bash
npm install
```

Tambem e comum nao versionar a pasta `dist`, caso o deploy seja feito por uma plataforma que execute o build automaticamente.
