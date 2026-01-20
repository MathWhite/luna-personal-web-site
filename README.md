# 🌙 Luna — Personal Website

**Luna** é um site pessoal moderno, performático e altamente visual, construído com foco em **design dark, interatividade elegante e infraestrutura simples**, totalmente **self-hosted**.

O projeto utiliza uma stack moderna baseada em **site estático**, garantindo **alta performance**, **baixo consumo de recursos** e **total controle criativo**, mesmo com animações ricas e elementos interativos.

---

## ✨ Conceito

Luna foi pensado para ser:

- Visualmente marcante (dark UI, glow, depth)
- Extremamente rápido
- Responsivo em qualquer tela
- Criativo sem ser pesado
- Fácil de manter e evoluir

O site combina **conteúdo estático** com **ilhas interativas**, permitindo animações, efeitos de mouse, gráficos e microinterações sem depender de backend complexo.

---

## 🎨 Paleta de Cores

A identidade visual do projeto é baseada na seguinte paleta:

| Cor | Uso sugerido |
|---|---|
| `#021024` | Background principal |
| `#052659` | Superfícies, cards |
| `#5483B3` | Destaques secundários |
| `#7DA0CA` | Texto secundário / UI |
| `#C1E8FF` | Destaques primários / glow |

Essa paleta favorece **contraste**, **profundidade** e **efeitos luminosos suaves**, ideal para interfaces dark modernas.

---

## 🧱 Stack Tecnológica

### Astro
Responsável pela estrutura do site e geração estática.

- HTML-first
- Islands Architecture
- JavaScript apenas onde necessário
- Excelente SEO e performance

---

### Tailwind CSS
Responsável por todo o visual.

- Layout responsivo
- Dark UI
- Gradientes, glow e glassmorphism
- CSS final enxuto e otimizado

---

### MDX
Responsável pelo conteúdo.

- Markdown com componentes
- Ideal para páginas “About”, posts e seções explicativas
- Conteúdo versionado em Git

---

### Caddy
Responsável pela entrega do site em produção.

- HTTPS automático
- Configuração simples
- Excelente performance
- Ideal para self-hosting em ARM / Armbian

---

## 🏝️ Arquitetura de Interatividade

O site segue o conceito de **Islands Architecture**:

- A maior parte do site é HTML estático
- Componentes interativos são carregados apenas no client
- Animações e efeitos rodam no navegador do usuário

Exemplos de interatividade suportados:

- Fundos animados
- Efeitos que reagem ao mouse
- Barras de skill animadas
- Gráficos e indicadores (XP, progresso)
- Hover effects avançados
- Microinterações suaves

Tudo isso **sem comprometer o servidor**.

---

## 📁 Estrutura do Projeto

```txt
src/
├─ pages/          # Rotas do site
├─ components/     # Componentes visuais
│  ├─ Hero/
│  ├─ Skills/
│  ├─ Dashboard/
│  └─ Background/
├─ content/        # MDX / Markdown
├─ styles/         # Estilos globais
└─ layouts/        # Layouts base
```

---

## 🚀 Fluxo de Desenvolvimento

1. Desenvolvimento local com Astro
2. Criação de layouts e animações com Tailwind
3. Conteúdo em MDX
4. Build estático (astro build)
5. Deploy do diretório /dist
6. Caddy serve os arquivos com HTTPS automático

## 🖥️ Infraestrutura

1. Site totalmente estático
2. Sem banco de dados
3. Sem backend obrigatório
4. Ideal para:
5. Armbian
6. Servidores ARM
7. VPS simples
8. Home servers
9. O consumo de recursos em produção é mínimo.

## 🎯 Objetivos do Projeto

1. Servir como site pessoal / portfólio
2. Ser uma vitrine técnica e visual
3. Demonstrar domínio de frontend moderno
4. Manter independência de plataformas externas
5. Facilitar evolução contínua do design

## ✨ Funcionalidades Implementadas

### � Arco Lunar com Transição de Paletas
- **Indicador de tempo**: Arco semicircular no topo mostrando a hora atual
- **Relógio visual**: 0° (meia-noite) → 90° (meio-dia) → 180° (23h59)
- **Transição automática de cores**:
  - **00h-12h**: Paleta Luna (azul escuro) → Moon (roxo/rosa)
  - **12h-24h**: Paleta Moon → Luna (volta ao azul)
  - Transição suave a cada minuto
- **Paletas**:
  - **Luna**: #021024, #052659, #5483B3, #7DA0CA, #C1E8FF (meia-noite)
  - **Moon**: #210635, #420D4B, #7B337E, #6667AB, #F5D5E0 (meio-dia)

### �🌌 Background Espacial Contínuo
- **Background fixo**: Permanece estático enquanto o conteúdo rola naturalmente
- **Estrelas piscantes**: 100+ estrelas com animação de twinkle aleatória
- **Meteoros**: Estrelas cadentes que atravessam a tela ocasionalmente
- **Nebulosas**: Galáxias sutis com efeito de pulse no fundo
- **Poeira cósmica**: Partículas flutuantes simulando poeira espacial
- **Planetas em órbita**: 3 planetas orbitando em velocidades diferentes
- **Performance**: Tudo em CSS puro, sem JavaScript, extremamente leve

### 🎨 Design System & UX
- **Scroll natural e fluido**: Sem snap forçado, transições suaves
- **Paleta Luna consistente**: Cores mantidas em todas as seções
- **Glassmorphism**: Efeitos de vidro com blur e transparência
- **Animações de entrada**: Elementos aparecem quando entram na viewport
- **Layout otimizado**: Conteúdo mesclado e uso eficiente do espaço

### 📱 Seções Reorganizadas
- **Hero + Sobre Mim**: Mesclados em grid responsivo (perfil + bio)
- **Skills**: Cards compactos organizados por categoria
- **Dashboard**: Métricas em grid 2x2/4x1 responsivo
- **Contato**: CTA clean e direto
- **Footer**: Transparente para não quebrar o fluxo visual

## 🔮 Evoluções Futuras (opcional)
1. Seção “Labs” para experimentos visuais
2. Dashboard pessoal gamificado
3. Integração com APIs públicas (GitHub, etc.)
4. Modo reduzido de animações (prefers-reduced-motion)
5. Versão ultra-light para mobile

## 📜 Licença
Projeto pessoal — uso livre como base para estudos e inspiração.