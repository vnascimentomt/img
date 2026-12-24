"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Brand } from "./brand";

const mainLinks = [
  { label: "Início", href: "/" },
  { label: "Soluções", href: "/solucoes" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

const productLinks = [
  {
    name: "Me° Software Atendimento",
    description: "Caixa compartilhada e equipes",
    href: "/atendimento",
  },
  {
    name: "Me° Software Automação",
    description: "Fluxos e integrações entre sistemas",
    href: "/automacao",
  },
  {
    name: "Me° Software Inteligência",
    description: "Assistentes e consulta contextual",
    href: "/inteligencia",
  },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
      <div className="container flex h-[76px] items-center justify-between">
        <Brand />

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 md:flex"
        >
          {mainLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-[13px] font-semibold text-slate-600 transition hover:text-blue"
            >
              {label}
            </Link>
          ))}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-haspopup="menu"
              onClick={() => setProductsOpen((prev) => !prev)}
              className="flex items-center gap-1 text-[13px] font-semibold text-slate-600 transition hover:text-blue"
            >
              Produtos
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {productsOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full w-72 pt-2"
              >
                <div className="rounded-xl border border-slate-100 bg-white p-2 shadow-soft">
                  {productLinks.map(({ name, description, href }) => (
                    <Link
                      key={href}
                      href={href}
                      role="menuitem"
                      onClick={() => setProductsOpen(false)}
                      className="block rounded-lg px-3 py-2.5 transition hover:bg-pale"
                    >
                      <span className="block text-sm font-semibold text-slate-800">
                        {name}
                      </span>
                      <span className="block text-xs text-slate-500">
                        {description}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <Link
          href="/contato"
          className="btn btn-primary hidden min-h-[44px] md:inline-flex"
        >
          Solicitar demonstração
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          className="rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-50 md:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navegação mobile"
          className="border-t border-slate-100 bg-white px-5 py-4 md:hidden"
        >
          <div className="space-y-1">
            {mainLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="mt-3 border-t border-slate-100 pt-3">
            <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Produtos
            </p>
            <div className="space-y-1">
              {productLinks.map(({ name, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-2 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-pale hover:text-blue"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/contato"
            onClick={() => setMobileOpen(false)}
            className="btn btn-primary mt-4 w-full"
          >
            Solicitar demonstração
          </Link>
        </nav>
      )}
    </header>
  );
}