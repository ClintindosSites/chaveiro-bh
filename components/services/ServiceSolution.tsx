import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import type { ServiceDetail } from "@/data/serviceDetails";
import { getWhatsAppLink } from "@/lib/whatsapp";

type ServiceSolutionProps = {
  service: ServiceDetail;
};

export default function ServiceSolution({ service }: ServiceSolutionProps) {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* CONTEÚDO */}

          <div>
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-yellow-700">
              Temos a solução para você
            </span>

            <h2 className="font-heading text-3xl font-bold leading-tight text-secondary sm:text-4xl">
              {service.solution.title}
            </h2>

            <p className="mt-6 leading-relaxed text-muted">
              {service.solution.problem}
            </p>

            <p className="mt-4 leading-relaxed text-muted">
              {service.solution.description}
            </p>

            {/* BENEFÍCIOS */}

            <ul className="mt-7 space-y-4">
              {service.solution.items.map(item => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={22}
                    className="shrink-0 text-yellow-600"
                  />

                  <span className="font-medium text-secondary">{item}</span>
                </li>
              ))}
            </ul>

            {/* BOTÃO */}

            <a
              href={getWhatsAppLink(service.cta.whatsappMessage)}
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-7 py-4 font-semibold text-secondary transition hover:bg-primary-hover sm:w-auto"
            >
              <FaWhatsapp size={22} />
              Falar com um chaveiro
            </a>
          </div>

          {/* IMAGEM */}

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-32 w-32 rounded-2xl bg-primary sm:-bottom-4 sm:-right-4 sm:h-48 sm:w-48"
            />

            <div className="relative aspect-4/3 overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={service.solution.image}
                alt={service.hero.badge}
                fill
                quality={75}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
