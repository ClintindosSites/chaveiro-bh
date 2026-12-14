"use client";

import { useState } from "react";

import {
  CircleHelp,
  Plus,
  Minus,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

import { faqs } from "@/data/faq";
import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  function toggleFAQ(index: number) {
    setActiveIndex(current => (current === index ? null : index));
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-padding bg-white"
    >
      <div className="container-site">
        {/* CABEÇALHO */}

        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-secondary">
            <CircleHelp size={17} />
            Perguntas frequentes
          </span>

          <h2
            id="faq-title"
            className="font-heading text-3xl leading-tight font-extrabold text-secondary sm:text-4xl lg:text-5xl"
          >
            Ainda tem alguma <span className="text-primary-hover">dúvida?</span>
          </h2>

          <p className="mt-5 leading-relaxed text-muted lg:text-lg">
            Confira as principais dúvidas sobre nossos serviços de chaveiro em
            Belo Horizonte e saiba como podemos ajudar você.
          </p>
        </div>

        {/* PERGUNTAS E RESPOSTAS */}

        <div className="mx-auto max-w-4xl space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-primary bg-primary/5"
                    : "border-border bg-light hover:border-primary/60"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                  >
                    <span className="font-heading text-sm font-bold leading-relaxed text-secondary sm:text-base">
                      {faq.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                        isOpen
                          ? "bg-primary text-secondary"
                          : "bg-secondary/5 text-secondary"
                      }`}
                    >
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>
                </h3>

                {/* RESPOSTA COM ANIMAÇÃO */}

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-6 sm:px-7">
                      <div className="mb-4 h-px bg-border" />

                      <p className="text-sm leading-relaxed text-muted sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* CTA DA SEÇÃO */}

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-border bg-light p-7 text-center sm:p-10">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20">
            <MessageCircle size={28} className="text-secondary" />
          </div>

          <h3 className="font-heading text-xl font-bold text-secondary sm:text-2xl">
            Não encontrou a resposta que procurava?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Entre em contato com nossa equipe. Estamos à disposição para
            esclarecer suas dúvidas e ajudar você a encontrar a solução para o
            serviço que precisa.
          </p>

          <a
            href={getWhatsAppLink(
              "Olá! Gostaria de esclarecer algumas dúvidas sobre os serviços do chaveiro."
            )}
            target={company.whatsapp ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center justify-center gap-3 rounded-xl  px-7 py-4 font-bold  transition bg-[#25D366] hover:bg-[#20BA5A] text-white"
          >
            <FaWhatsapp size={21} />
            Fale com nosso chaveiro
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
