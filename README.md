# Null 🌌

Null is a high-performance, minimalist, and high-fidelity collaborative workspace designed for deep focus. It combines a powerful rich-text editing experience with a sleek, futuristic interface.

![Null Dashboard Preview](https://github.com/KingshukChatterjee007/Null/blob/main/public/preview.png?raw=true)

## ✨ Features

- **🚀 Futuristic UI**: A premium, "HUD-inspired" design language with smooth transitions and glassmorphism.
- **📝 TipTap-Powered Editor**: A robust rich-text editing experience with support for code blocks, images, links, and task lists.
- **⚡ HUD Mode**: A distraction-free "Heads Up Display" mode for immersive writing sessions (`Ctrl+Shift+H`).
- **🔍 Command Palette**: Instant navigation and action execution via `Cmd/Ctrl + K`.
- **💾 Local-First Persistence**: Powered by IndexedDB for instant loads and offline capability.
- **☁️ Cloud Sync**: Seamless integration with Supabase for real-time collaboration and cross-device sync.
- **⌨️ Keyboard Centric**: Full control of your workspace without leaving the keyboard.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org) (App Router)
- **Styling**: [Tailwind CSS 4.0+](https://tailwindcss.com)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Editor**: [TipTap](https://tiptap.dev/)
- **Database/Auth**: [Supabase](https://supabase.com/)
- **Local Storage**: [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or later
- A Supabase account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/KingshukChatterjee007/Null.git
   cd Null
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## ⌨️ Shortcuts

- `Ctrl + B`: Toggle Sidebar
- `Ctrl + Shift + H`: Toggle HUD Mode
- `Ctrl + K`: Open Command Palette

## 📄 License

This project is licensed under the MIT License.
