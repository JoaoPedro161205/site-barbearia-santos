"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/config";

const navItems = [
  { href: "#servicos", label: "Serviços" },
  { href: "#planos", label: "Clube" },
  { href: "#como-agendar", label: "Agendar" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b0b0b]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#topo" className="min-w-0">
          <span className="block truncate font-display text-sm font-bold uppercase tracking-[0.08em] text-[color:var(--color-accent)] sm:text-base sm:tracking-[0.12em]">
            {site.name}
          </span>
        </a>

        <nav className="hidden items-center gap-5 text-sm text-stone-400 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-stone-300 lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X size={22} className="h-6 w-6 shrink-0" aria-hidden />
          ) : (
            <Menu size={22} className="h-6 w-6 shrink-0" aria-hidden />
          )}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-[#0b0b0b] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1 text-sm text-stone-300">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-2 py-2 hover:bg-white/5 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
