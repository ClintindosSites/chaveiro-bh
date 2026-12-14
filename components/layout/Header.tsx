"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  KeyRound,
  MapPin,
  Phone,
  Clock,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";

import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";

// ==========================================
// LINKS DE NAVEGAÇÃO
// ==========================================

const navigation = [
  {
    label: "Início",
    href: "/",
  },
  {
    label: "Nossos serviços",
    href: "/#servicos",
  },
  {
    label: "Sobre nós",
    href: "/#sobre",
  },
  {
    label: "Localização",
    href: "/#localizacao",
  },
];

// ==========================================
// HEADER
// ==========================================

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const lastScrollY = useRef(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // ==========================================
  // COMPORTAMENTO DURANTE O SCROLL
  // ==========================================

  useEffect(() => {
    lastScrollY.current = Math.max(window.scrollY, 0);

    let ticking = false;
    let frameId = 0;

    function updateHeader() {
      const currentScrollY = Math.max(window.scrollY, 0);

      setScrolled(currentScrollY > 20);

      // Mantém o header visível próximo ao topo
      if (currentScrollY <= 100 || menuOpen) {
        setHeaderVisible(true);
        lastScrollY.current = currentScrollY;
      } else {
        const difference = currentScrollY - lastScrollY.current;

        // Evita oscilações com pequenos movimentos
        if (Math.abs(difference) >= 8) {
          setHeaderVisible(difference < 0);
          lastScrollY.current = currentScrollY;
        }
      }

      ticking = false;
    }

    function handleScroll() {
      if (!ticking) {
        frameId = window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }

    updateHeader();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frameId);
    };
  }, [menuOpen]);

  // ==========================================
  // ABRIR E FECHAR MENU MOBILE
  // ==========================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (menuOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!menuOpen && dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  // ==========================================
  // BLOQUEAR SCROLL COM MENU ABERTO
  // ==========================================

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // ==========================================
  // FECHAR AO REDIMENSIONAR PARA DESKTOP
  // ==========================================

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    function handleResize() {
      if (mediaQuery.matches) {
        setMenuOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  function openMenu() {
    setHeaderVisible(true);
    setMenuOpen(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  const whatsappLink = getWhatsAppLink(
    "Olá! Encontrei o chaveiro pelo site e gostaria de informações sobre os serviços."
  );

  return (
    <>
      {/* =====================================
          HEADER PRINCIPAL
      ====================================== */}

      <header
        className={`
          sticky top-0 z-50 w-full
          bg-white
          motion-safe:transition-transform
          motion-safe:duration-300
          motion-safe:ease-in-out
          ${
            headerVisible
              ? "translate-y-0"
              : "-translate-y-full focus-within:translate-y-0"
          }
          ${scrolled ? "shadow-lg" : "border-b border-gray-100"}
        `}
      >
        {/* =====================================
            TOPBAR DESKTOP
        ====================================== */}

        <div className="hidden bg-secondary py-2.5 text-white lg:block">
          <div className="container-site flex items-center justify-between gap-6">
            <a
              href={company.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs transition hover:text-primary"
            >
              <MapPin size={15} className="text-primary" />
              {company.address.street}, {company.address.number} -{" "}
              {company.address.neighborhood}, {company.address.city} - MG
            </a>

            <div className="flex items-center gap-6">
              {company.openingHours && (
                <div className="flex items-center gap-2 text-xs">
                  <Clock size={15} className="text-primary" />

                  {company.openingHours}
                </div>
              )}

              {company.phone && (
                <a
                  href={`tel:${company.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-2 text-xs transition hover:text-primary"
                >
                  <Phone size={15} className="text-primary" />

                  {company.phone}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* =====================================
            NAVEGAÇÃO PRINCIPAL
        ====================================== */}

        <div className="container-site">
          <div className="flex h-20 items-center justify-between gap-6 lg:h-22">
            {/* LOGO */}

            <Link
              href="/"
              className="flex shrink-0 items-center gap-3"
              aria-label={`${company.name} - Página inicial`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary sm:h-12 sm:w-12">
                <KeyRound
                  size={28}
                  strokeWidth={2.3}
                  className="text-secondary"
                />
              </div>

              <div>
                <span className="block font-heading text-lg font-bold leading-tight text-secondary sm:text-xl">
                  {company.name}
                </span>

                <span className="block text-xs font-medium text-muted">
                  Chaveiro em Belo Horizonte
                </span>
              </div>
            </Link>

            {/* MENU DESKTOP */}

            <nav
              aria-label="Menu principal"
              className="hidden items-center gap-7 lg:flex xl:gap-9"
            >
              {navigation.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative whitespace-nowrap text-sm font-semibold text-secondary transition after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:text-yellow-700 hover:after:w-full"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* WHATSAPP DESKTOP */}

            <a
              href={whatsappLink}
              className="hidden shrink-0 items-center justify-center gap-2 rounded-lg  px-5 py-3.5 text-sm font-bold  transition lg:inline-flex bg-[#25D366] hover:bg-[#20BA5A] text-white"
            >
              <FaWhatsapp size={21} />
              Solicitar orçamento
            </a>

            {/* BOTÃO MENU MOBILE */}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={openMenu}
              aria-label="Abrir menu de navegação"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-secondary transition hover:bg-primary-hover lg:hidden"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      {/* =====================================
          MENU LATERAL MOBILE
      ====================================== */}

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        onClose={() => {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }}
        onCancel={closeMenu}
        onClick={event => {
          if (event.target === event.currentTarget) {
            closeMenu();
          }
        }}
        className="mobile-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[88%] max-w-95 border-0 bg-white p-0 text-secondary shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-[2px]"
      >
        <div className="flex min-h-full flex-col">
          {/* CABEÇALHO DO MENU */}

          <div className="flex items-center justify-between gap-4 bg-secondary px-5 py-6">
            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center gap-3"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary">
                <KeyRound size={26} className="text-secondary" />
              </div>

              <div>
                <span
                  id="mobile-menu-title"
                  className="block font-heading text-base font-bold text-white"
                >
                  {company.name}
                </span>

                <span className="text-xs text-gray-400">Chaveiro em BH</span>
              </div>
            </Link>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Fechar menu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white transition hover:bg-white/10"
            >
              <X size={24} />
            </button>
          </div>

          {/* LINKS DE NAVEGAÇÃO */}

          <nav aria-label="Menu mobile" className="px-5 py-7">
            <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-muted">
              Navegação
            </span>

            <div className="space-y-2">
              {navigation.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="group flex items-center justify-between gap-4 rounded-lg border border-gray-100 bg-light px-4 py-4 text-sm font-semibold transition hover:border-primary hover:bg-primary/10"
                >
                  {item.label}

                  <ChevronRight
                    size={18}
                    className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-yellow-700"
                  />
                </Link>
              ))}
            </div>
          </nav>

          {/* INFORMAÇÕES DE CONTATO */}

          <div className="border-t border-gray-100 px-5 py-6">
            <span className="mb-5 block text-xs font-bold uppercase tracking-widest text-muted">
              Entre em contato
            </span>

            <div className="space-y-5">
              <a
                href={company.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                  <MapPin size={20} className="text-secondary" />
                </div>

                <div>
                  <span className="block text-sm font-bold">
                    Nossa localização
                  </span>

                  <span className="mt-1 block text-xs leading-relaxed text-muted">
                    {company.address.street}, {company.address.number}
                    <br />
                    {company.address.neighborhood} - {company.address.city}
                  </span>
                </div>
              </a>

              {company.phone && (
                <a
                  href={`tel:${company.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                    <Phone size={20} />
                  </div>

                  <div>
                    <span className="block text-sm font-bold">Telefone</span>

                    <span className="text-xs text-muted">{company.phone}</span>
                  </div>
                </a>
              )}

              {company.openingHours && (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                    <Clock size={20} />
                  </div>

                  <div>
                    <span className="block text-sm font-bold">
                      Horário de atendimento
                    </span>

                    <span className="text-xs text-muted">
                      {company.openingHours}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RODAPÉ DO MENU */}

          <div className="mt-auto border-t border-gray-100 bg-light px-5 py-6">
            <a
              href={whatsappLink}
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#25D366] px-4 py-4 text-sm font-bold text-white transition hover:bg-[#20BA5A]"
            >
              <FaWhatsapp size={23} />
              Fale pelo WhatsApp
            </a>

            {(company.social.instagram || company.social.facebook) && (
              <div className="mt-5 flex items-center justify-center gap-3">
                {company.social.instagram && (
                  <a
                    href={company.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white transition hover:border-primary hover:bg-primary"
                  >
                    <FaInstagram size={20} />
                  </a>
                )}

                {company.social.facebook && (
                  <a
                    href={company.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white transition hover:border-primary hover:bg-primary"
                  >
                    <FaFacebookF size={18} />
                  </a>
                )}
              </div>
            )}

            <p className="mt-5 text-center text-xs text-muted">
              Atendimento em Belo Horizonte e região
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
