"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-zinc-950 text-white p-4 flex justify-center gap-6 shadow-lg">
      <Link href="/">Home</Link>
      <Link href="/sobre">Sobre</Link>
      <Link href="/academica">Acadêmica</Link>
      <Link href="/profissional">Profissional</Link>
      <Link href="/projetos">Projetos</Link>
    </nav>
  );
}