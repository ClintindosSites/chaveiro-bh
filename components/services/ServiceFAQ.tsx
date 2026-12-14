import { Plus } from "lucide-react";

import type { ServiceDetail } from "@/data/serviceDetails";

type ServiceFAQProps = {
  service: ServiceDetail;
};

export default function ServiceFAQ({ service }: ServiceFAQProps) {
  if (!service.faqs.length) return null;

  return (
    <section id="perguntas-frequentes" className="section-padding bg-light">
      <div className="container-site">
        {/* TÍTULO */}

        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-yellow-700">
            Tire suas dúvidas
          </span>

          <h2 className="font-heading text-3xl font-bold text-secondary sm:text-4xl">
            Perguntas frequentes
          </h2>

          <p className="mt-4 leading-relaxed text-muted">
            Confira as principais dúvidas sobre nosso serviço.
          </p>
        </div>

        {/* ACCORDION */}

        <div className="mx-auto max-w-3xl space-y-4">
          {service.faqs.map(faq => (
            <details
              key={faq.question}
              name={`faq-${service.slug}`}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition open:border-primary open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-semibold text-secondary [&::-webkit-details-marker]:hidden sm:px-6">
                {faq.question}

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-secondary transition group-open:bg-primary">
                  <Plus
                    size={19}
                    className="transition-transform duration-300 group-open:rotate-45"
                  />
                </span>
              </summary>

              <div className="px-5 pb-6 leading-relaxed text-muted sm:px-6">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
