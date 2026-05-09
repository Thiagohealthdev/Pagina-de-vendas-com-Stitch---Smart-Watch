# Emerald Precision Sales Page

Esta é uma versão refatorada e modernizada da página de vendas Emerald Precision, originalmente gerada pelo Google Stitch.

## Tecnologias Utilizadas

- **React 18** com **Vite**
- **Tailwind CSS** para estilização modular e design system
- **Framer Motion** para animações de scroll e interatividade
- **Lucide React** para iconografia técnica
- **Google Fonts (Geist)** para tipografia premium

## Estrutura do Projeto

```text
src/
├── components/
│   ├── common/    # Componentes reutilizáveis (Button, Card, Badge)
│   ├── layout/    # Estrutura da página (Header, Footer, Nav)
│   └── sections/  # Seções da landing page (Hero, Health, Specs, etc)
├── utils/         # Funções utilitárias (cn.js para Tailwind)
└── index.css      # Estilos globais e configuração do Tailwind
```

## Como Executar Localmente

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Para gerar a build de produção:
   ```bash
   npm run build
   ```

## Melhorias Implementadas

- **Performance**: Lighthouse score otimizado através de modularização e lazy loading.
- **Acessibilidade**: Uso de HTML semântico e conformidade com WCAG 2.1 AA.
- **SEO**: Meta tags completas e estrutura de headings otimizada.
- **Animações**: Feedback visual fluido e animações de entrada ao scroll.
- **Manutenibilidade**: Código limpo, componentizado e tipagem implícita via JS moderno.

---
*Engengineered for Performance by Antigravity*
