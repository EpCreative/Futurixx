import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SITE_DATA } from "@/data/futurixx";

export default function ContactSection() {
  return (
    <footer
      id="contato"
      className="border-t border-white/10 bg-[#05060A] pb-10 pt-16 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-white/45 uppercase">
              FUTURIXX • HOLDING
            </p>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/65">
              {SITE_DATA.brand.footerStatement}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[600px]">
            <a
              href={`mailto:${SITE_DATA.contact.email}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition hover:border-white/30 hover:bg-white/[0.06]"
            >
              <div className="flex items-center justify-between text-white/45">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
                  E-mail
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </div>
              <p className="mt-2 flex items-center gap-2 truncate text-xs font-medium text-white/90 sm:text-sm">
                <Mail className="h-3.5 w-3.5 shrink-0 text-white/45" />
                {SITE_DATA.contact.email}
              </p>
            </a>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
              <div className="flex items-center justify-between text-white/45">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
                  Telefone
                </span>
                <Phone className="h-3.5 w-3.5" />
              </div>
              <p className="mt-2 text-xs font-medium text-white/90 sm:text-sm">
                {SITE_DATA.contact.phone}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
              <div className="flex items-center justify-between text-white/45">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
                  Sede
                </span>
                <MapPin className="h-3.5 w-3.5" />
              </div>
              <p className="mt-2 text-xs font-medium text-white/90 sm:text-sm">
                {SITE_DATA.contact.region}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>{SITE_DATA.brand.legal}</p>
          <div className="flex items-center gap-6 font-mono text-[11px] tracking-wider uppercase">
            <a href="#negocios" className="transition hover:text-white/80">
              Negócios
            </a>
            <a href="#sobre" className="transition hover:text-white/80">
              Sobre
            </a>
            <a href="#" className="transition hover:text-white/80">
              Topo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
