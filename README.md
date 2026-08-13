# Modelo de Página Narrativa

Uma interface React responsiva para páginas pessoais, portfólios e projetos editoriais. O repositório contém somente o código-fonte e os arquivos necessários para executar e adaptar o projeto.

## Tecnologias

- React
- TypeScript
- Vite
- CSS puro

## Como executar

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura do projeto

```text
.
├── src/
│   ├── App.tsx       # Componente principal e interações da página
│   ├── main.tsx      # Ponto de entrada da aplicação React
│   └── styles.css    # Estilos, layout responsivo e temas
├── index.html        # Documento HTML base carregado pelo Vite
├── vite.config.ts    # Configuração do bundler
├── tsconfig*.json    # Configuração do TypeScript
└── eslint.config.js  # Regras de análise estática
```

## Personalização

Edite `src/App.tsx` para trocar textos, seções e blocos de conteúdo. Em `src/styles.css`, ajuste a paleta, tipografia, espaçamentos e pontos de quebra para adequar a interface ao seu projeto.

## Scripts

- `npm run dev`: inicia o ambiente de desenvolvimento.
- `npm run build`: verifica os tipos e gera os arquivos de produção em `dist/`.
- `npm run preview`: abre localmente a versão gerada.
- `npm run lint`: executa a análise estática do código.
