# Website Builder

> A powerful, intuitive website builder built with **Nuxt 4**, **Vue 3**, and **TypeScript**.

## ✨ Features

- 🧱 **Drag & Drop Builder** – Visually compose web pages using reusable blocks
- ⚡ **Nuxt 4 Powered** – SSR, SSG, and hybrid rendering out of the box
- 🎨 **Nuxt UI** – Beautiful, accessible UI components
- 📦 **Pinia State Management** – With undo/redo history for the builder
- 🌙 **Dark Mode** – Built-in light/dark theme support
- 📄 **Content Management** – Powered by `@nuxt/content`
- 🖼️ **Image Optimization** – Automatic image resizing via `@nuxt/image`
- 🔤 **Custom Fonts** – Managed seamlessly with `@nuxt/fonts`
- 🧩 **Icon Library** – Thousands of icons via `@nuxt/icon`
- 🔷 **TypeScript** – Full type safety throughout

## 🏗️ Project Structure

```
website-builder/
├── app/
│   ├── assets/
│   │   └── css/main.css        # Global styles
│   ├── components/
│   │   ├── AppHeader.vue       # Navigation header
│   │   └── AppFooter.vue       # Footer
│   ├── composables/
│   │   ├── useBlocks.ts        # Block creation helpers
│   │   └── useExporter.ts      # HTML export utility
│   ├── layouts/
│   │   ├── default.vue         # Main layout with header/footer
│   │   └── blank.vue           # Full-screen layout (for builder)
│   ├── pages/
│   │   ├── index.vue           # Landing page
│   │   └── builder.vue         # Website builder UI
│   ├── stores/
│   │   └── builder.ts          # Pinia store with undo/redo
│   └── app.vue                 # Root app component
├── server/
│   └── api/
│       ├── health.get.ts       # Health check endpoint
│       └── templates.get.ts    # Templates API
├── nuxt.config.ts              # Nuxt configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/Yagnesh-Ajagiya/website-builder.git
cd website-builder

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Nuxt 4](https://nuxt.com) | Full-stack Vue framework |
| [Vue 3](https://vuejs.org) | UI framework |
| [TypeScript](https://typescriptlang.org) | Type safety |
| [Nuxt UI](https://ui.nuxt.com) | UI component library |
| [Pinia](https://pinia.vuejs.org) | State management |
| [@nuxt/content](https://content.nuxt.com) | Content management |
| [@nuxt/image](https://image.nuxt.com) | Image optimization |
| [@nuxt/fonts](https://fonts.nuxt.com) | Font management |
| [@nuxt/icon](https://github.com/nuxt/icon) | Icon library |

## 📄 License

MIT
