# SEAP - Transparência Financeira

Sistema de controle e visualização de recursos financeiros, processos administrativos (PAE) e licitações (Pregões) para a Secretaria de Estado de Administração Penitenciária (SEAP - Pará).

## Repositório
Este projeto está hospedado em: [https://github.com/jairmorais1974/recursos](https://github.com/jairmorais1974/recursos)

## Funcionalidades

- **Dashboard de Recursos**: Visão consolidada de saldos, economias e execução.
- **Gestão de Fontes**: Detalhamento de convênios e fundos.
- **Controle de Processos (PAE)**: Visualização detalhada de itens do Termo de Referência (TR).
- **Acompanhamento de Pregões**: Histórico de homologação e contratos gerados.
- **Análise com IA**: Geração de insights automáticos sobre o desempenho financeiro dos recursos.

## Tecnologias

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- Shadcn/UI
- Genkit (Inteligência Artificial)
- Lucide Icons

## Comandos Iniciais (Git)
```bash
git init
git remote add origin https://github.com/jairmorais1974/recursos.git
git add .
git commit -m "Initial commit: Sistema SEAP Transparência"
git push -u origin main
```

## Como rodar o projeto

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Configure as variáveis de ambiente no arquivo `.env` (necessário API Key para IA).

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
