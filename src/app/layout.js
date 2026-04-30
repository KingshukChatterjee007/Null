import "./globals.css";

export const metadata = {
  title: "Null Ø | Developer Productivity Workspace",
  description: "A local-first, Notion-meets-Obsidian markdown editor for developers.",
  manifest: "/manifest.json",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
  themeColor: "#007aff",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Null Workspace",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col overflow-hidden bg-black selection:bg-indigo-500/30">
        {children}
      </body>
    </html>
  );
}
