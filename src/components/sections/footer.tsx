"use client";

import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { useSiteContent } from "@/context/site-content-context";

export function Footer() {
  const { contact } = useSiteContent();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Quem Somos", href: "/sobre-nos" },
    { label: "Soluções", href: "/servicos" },
    { label: "Diferenciais", href: "/#diferenciais" },
    { label: "Contato", href: "/contato" },
  ];

  return (
    <footer id="contato" className="bg-dozze-dark text-white border-t border-white/10 pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Col */}
          <div className="space-y-8">
            <Link href="/" className="flex flex-col gap-1">
              <Logo isDark className="scale-75 origin-left" />
            </Link>
            <p className="text-lg text-white/90 leading-relaxed max-w-xs font-thin">
              Ativando a identidade de líderes para gerar fluidez, performance e crescimento sustentável na hospitalidade.
            </p>
            <div className="flex gap-4">
              <Link href="https://www.instagram.com/dozzehm/" target="_blank" className="p-3 bg-white/5 text-white hover:bg-dozze-lime hover:text-dozze-dark transition-all rounded-none">
                <Instagram size={20} />
              </Link>
              <Link href="https://www.linkedin.com/company/dozzebusiness" target="_blank" className="p-3 bg-white/5 text-white hover:bg-dozze-lime hover:text-dozze-dark transition-all rounded-none">
                <Linkedin size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-xs font-bold tracking-[0.3em] text-dozze-lime">Navegação</h4>
            <ul className="space-y-4">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-base text-white/80 hover:text-white transition-colors inline-flex items-center gap-1 group font-normal tracking-wider">
                    {item.label}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Col */}
          <div className="space-y-8">
            <h4 className="text-xs font-bold tracking-[0.3em] text-dozze-lime">Soluções</h4>
            <ul className="space-y-4">
              {[
                { label: "Administração Hoteleira", href: "/servicos" },
                { label: "Educação Corporativa", href: "/academia" },
                { label: "Seleção de Lideranças", href: "/recrutamento" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-base text-white/80 hover:text-white transition-colors font-normal">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="https://dorenhotels.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-col gap-1 px-4 py-3 border border-dozze-lime/40 text-dozze-lime hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300 group"
            >
              <span className="flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase">
                Conheça a Doren
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <span className="text-sm font-normal tracking-wide normal-case opacity-70">Franqueadora de Hotéis</span>
            </a>
          </div>

          {/* Contact Col */}
          <div className="space-y-8">
            <h4 className="text-xs font-bold tracking-[0.3em] text-dozze-lime">Contato</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-dozze-lime mt-1" />
                <div>
                  <p className="text-[10px] font-bold tracking-widest text-white/70 mb-1">Telefone Comercial</p>
                  <p className="text-lg font-bold text-white">{contact.phone}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-dozze-lime mt-1" />
                <div>
                  <p className="text-[10px] font-bold tracking-widest text-white/70 mb-1">E-mail</p>
                  <p className="text-lg font-bold text-white underline decoration-dozze-lime decoration-2 underline-offset-4">
                    {contact.email}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-dozze-lime mt-1" />
                <div>
                  <p className="text-[10px] font-bold tracking-widest text-white/70 mb-1">Localização</p>
                  <p className="text-lg font-bold text-white leading-tight">{contact.address}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <p className="text-xs text-white/60 tracking-widest">
              © {currentYear} DOZZE Hospitality Management.
            </p>
            <Link
              href="/politica-de-privacidade"
              className="text-xs text-white/40 hover:text-white/70 transition-colors tracking-widest"
            >
              Política de Privacidade &amp; LGPD
            </Link>
          </div>
          <div className="flex items-center gap-3 text-xs text-white/60 tracking-widest">
            <span className="w-12 h-[1px] bg-white/10" />
            Desenvolvido por
            <img src="/openleads-logo.png" alt="Open Leads" className="h-5 opacity-40 hover:opacity-70 transition-opacity" />
          </div>
        </div>
      </div>
    </footer>
  );
}
