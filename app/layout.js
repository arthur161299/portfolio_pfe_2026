export const metadata = {
  title: "Meu Portfólio",
  description: "Portfólio desenvolvido com Next.js",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="navbar">
          <nav>
            <a href="/">Home</a>
            <a href="/sobre">Sobre</a>
            <a href="/experiencia-academica">Acadêmica</a>
            <a href="/experiencia-profissional">Profissional</a>
            <a href="/projetos">Projetos</a>
            <a href="/contato">Contato</a>
          </nav>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}