"use client";

import Link from "next/link";
import { useState } from "react";

import {
  KeyRound,
  MapPin,
  Phone,
  Clock,
  Menu,
  X,
  MessageCircle,
} from "lucide-react";

import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";

const navigation = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Sobre nós", href: "/#sobre" },
  { label: "Localização", href: "/#localizacao" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* BARRA SUPERIOR */}

      <div className="hidden bg-secondary text-white lg:block">
        <div className="container-site flex items-center justify-between py-2.5 text-xs">
          <a
            href={company.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition hover:text-primary"
          >
            <MapPin size={15} className="text-primary" />
            Rua Seranata, 41 - Serra, Belo Horizonte
          </a>

          <div className="flex items-center gap-6">
            {company.openingHours && (
              <div className="flex items-center gap-2">
                <Clock size={15} className="text-primary" />

                {company.openingHours}
              </div>
            )}

            {company.phone && (
              <a
                href={`tel:${company.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-2 hover:text-primary"
              >
                <Phone size={15} className="text-primary" />

                {company.phone}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* MENU PRINCIPAL */}

      <div className="border-b border-border bg-white">
        <div className="container-site flex h-20 items-center justify-between">
          {/* LOGOTIPO PROVISÓRIO */}

          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label={`${company.name} - Página inicial`}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <KeyRound size={29} className="text-secondary" />
            </div>

            <div className="leading-tight">
              <span className="block font-heading text-lg font-extrabold text-secondary">
                CHAVEIRO SERRA
              </span>

              <span className="text-[10px] font-semibold tracking-[0.25em] text-muted">
                BELO HORIZONTE
              </span>
            </div>
          </Link>

          {/* MENU DESKTOP */}

          <nav
            aria-label="Menu principal"
            className="hidden items-center gap-8 lg:flex"
          >
            {navigation.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-secondary transition hover:text-primary-hover"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* BOTÃO DESKTOP */}

          <a
            href={getWhatsAppLink()}
            target={company.whatsapp ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-secondary transition hover:bg-primary-hover lg:flex"
          >
            <MessageCircle size={19} />
            Solicitar atendimento
          </a>

          {/* BOTÃO MOBILE */}

          <button
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg bg-light p-3 text-secondary lg:hidden"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* MENU MOBILE */}

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Menu mobile"
            className="absolute left-0 top-full w-full border-t border-border bg-white shadow-xl lg:hidden"
          >
            <div className="container-site flex flex-col gap-1 py-5">
              {navigation.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-3 font-medium text-secondary transition hover:bg-light"
                >
                  {item.label}
                </Link>
              ))}

              <a
                href={getWhatsAppLink()}
                target={company.whatsapp ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-4 font-bold text-secondary"
              >
                <MessageCircle size={20} />
                Solicitar atendimento
              </a>

              <a
                href={company.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 text-xs text-muted"
              >
                <MapPin size={16} />
                Rua Seranata, 41 - Serra, BH
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
