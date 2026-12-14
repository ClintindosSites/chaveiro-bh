import Image from "next/image";

import { CheckCircle2, MapPin, ShieldCheck } from "lucide-react";

import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa";

const differentials = [
  "Atendimento personalizado",
  "Equipamentos especializados",
  "Loja física no bairro Serra",
  "Atendimento a domicílio",
  "Praticidade e segurança",
  "Soluções para diferentes necessidades",
];

export default function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="section-padding bg-white"
    >
      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* IMAGEM */}

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-32 w-32 rounded-2xl bg-primary lg:-left-5 lg:-top-5"
            />

            <div className="relative aspect-4/4.5 overflow-hidden rounded-2xl bg-secondary">
              <Image
                src="/images/about/chaveiro-serra-bh.webp"
                alt="Profissional chaveiro em ambiente de trabalho especializado"
                fill
                quality={75}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* CARD SOBRE A IMAGEM */}

            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-xl bg-primary p-5 shadow-xl sm:right-auto lg:-right-6 lg:left-auto lg:bottom-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary">
                <MapPin size={25} className="text-primary" />
              </div>

              <div>
                <p className="font-heading font-bold text-secondary">
                  Estamos no bairro Serra
                </p>

                <p className="mt-1 text-sm text-secondary/80">
                  Belo Horizonte - MG
                </p>
              </div>
            </div>
          </div>

          {/* CONTEÚDO */}

          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-secondary">
              <ShieldCheck size={17} />
              Conheça nossa empresa
            </span>

            <h2
              id="about-title"
              className="font-heading text-3xl leading-tight font-extrabold text-secondary sm:text-4xl lg:text-5xl"
            >
              Seu chaveiro de confiança em
              <span className="text-primary-hover"> Belo Horizonte</span>
            </h2>

            <p className="mt-6 leading-relaxed text-muted">
              Localizado no bairro Serra, o {company.name} oferece soluções em
              confecção e cópia de chaves, chaves automotivas e amolação de
              alicates, atendendo às diferentes necessidades do seu dia a dia.
            </p>

            <p className="mt-4 leading-relaxed text-muted">
              Nosso objetivo é proporcionar um atendimento profissional, com
              praticidade e atenção aos detalhes. Você pode visitar nossa loja
              física ou consultar a disponibilidade de atendimento a domicílio
              em Belo Horizonte.
            </p>

            {/* DIFERENCIAIS */}

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {differentials.map(item => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-primary-hover"
                  />

                  <span className="text-sm font-medium text-secondary">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}

            <a
              href={getWhatsAppLink(
                "Olá! Gostaria de conhecer os serviços do chaveiro."
              )}
              target={company.whatsapp ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-secondary transition hover:bg-primary-hover"
            >
              <FaWhatsapp size={22} />
              Fale com nosso chaveiro
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
