import { CheckCircle2, ShieldCheck, ThumbsUp } from "lucide-react";

import type { ServiceDetail } from "@/data/serviceDetails";

type ServiceBenefitsProps = {
  service: ServiceDetail;
};

const icons = [CheckCircle2, ShieldCheck, ThumbsUp];

export default function ServiceBenefits({ service }: ServiceBenefitsProps) {
  return (
    <section className="bg-primary py-6">
      <div className="container-site">
        <div className="grid gap-5 md:grid-cols-3 md:gap-0">
          {service.benefits.map((benefit, index) => {
            const Icon = icons[index % icons.length];

            return (
              <div
                key={benefit}
                className="flex items-center justify-center gap-3 text-secondary md:border-r md:border-black/15 md:px-5 md:last:border-r-0"
              >
                <Icon size={27} strokeWidth={2} className="shrink-0" />

                <span className="text-sm font-semibold sm:text-base">
                  {benefit}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
