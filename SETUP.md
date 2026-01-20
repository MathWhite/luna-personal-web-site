## 🎨 Funcionalidades

### Scroll Snap Interativo
- **Seções Full-Screen**: Cada seção (Hero, Sobre, Skills, Dashboard, Contato) ocupa 100vh
- **Navegação Automática**: Scroll do mouse automaticamente "snapeia" para a próxima seção
- **Controles por Teclado**:
  - `↑/↓` ou `Page Up/Down` ou `Espaço` para navegar entre seções
  - `Home/End` para ir à primeira/última seção
- **Animações de Entrada**: Elementos animam suavemente quando entram na viewport

### Design System Luna
- **Paleta de Cores**: Background escuro (#021024) com destaques em azul (#5483B3) e glow (#C1E8FF)
- **Glassmorphism**: Cards com efeito de vidro, blur e transparência
- **Animações**: Barras de skill animadas, particles flutuantes, efeitos hover
- **Typography**: Fontes modernas com text-shadow para efeito glow

### Performance
- **Static Site**: Gerado em build-time, sem servidor necessário
- **Islands Architecture**: Apenas JavaScript necessário é carregado
- **Otimizado**: CSS minificado, imagens lazy-loaded, cache headers

## 🚀 Como Testar

### Desenvolvimento Local
```bash
npm run dev
```
Acesse `http://localhost:4321` e teste:

1. **Scroll com Mouse**: Role a página para ver o snap automático entre seções
2. **Navegação por Teclado**: Use as setas ↑/↓ ou Page Up/Down
3. **Animações**: Observe como os elementos animam ao entrar na tela
4. **Responsividade**: Teste em diferentes tamanhos de tela

### Build de Produção
```bash
npm run build
npm run preview
```

## 🎯 Próximos Passos

- Personalize o conteúdo em `src/pages/index.astro`
- Ajuste cores no `tailwind.config.mjs`
- Adicione mais seções ou modifique as existentes
- Configure o domínio no `Caddyfile`
- Deploy no seu servidor preferido

## 📁 Estrutura do Projeto

```
├── public/              # Assets estáticos
├── src/
│   ├── components/      # Componentes reutilizáveis
│   │   ├── Hero/
│   │   ├── Skills/
│   │   ├── Dashboard/
│   │   └── Background/
│   ├── content/         # Conteúdo MDX
│   ├── layouts/         # Layouts base
│   ├── pages/           # Rotas do site
│   └── styles/          # Estilos globais
├── astro.config.mjs     # Configuração do Astro
├── tailwind.config.mjs  # Configuração do Tailwind
├── Caddyfile           # Configuração do Caddy
└── package.json
```

## 🎨 Customização

### Cores

As cores do tema estão definidas no [tailwind.config.mjs](tailwind.config.mjs) usando a paleta Luna:

- `luna-darkest`: #021024
- `luna-dark`: #052659
- `luna-blue`: #5483B3
- `luna-light`: #7DA0CA
- `luna-glow`: #C1E8FF

### Conteúdo

Edite o arquivo [src/pages/index.astro](src/pages/index.astro) para personalizar:

- Nome e tagline no Hero
- Skills e níveis
- Stats do Dashboard
- Links de contato

### Componentes

Todos os componentes estão em `src/components/` e podem ser personalizados ou estendidos.

## 🏗️ Deploy

### Build

```bash
npm run build
```

O site será gerado em `dist/`.

### Deploy com Caddy

1. Ajuste o `Caddyfile` com seu domínio
2. Configure o path para `dist/`
3. Rode Caddy:

```bash
caddy run
```

Caddy automaticamente gerará certificados SSL via Let's Encrypt.

## 🛠️ Tecnologias

- **Astro** - Framework web moderno
- **Tailwind CSS** - Utility-first CSS
- **MDX** - Markdown com componentes
- **Caddy** - Web server com HTTPS automático

## 📝 Licença

Projeto pessoal — uso livre para estudos e inspiração.
