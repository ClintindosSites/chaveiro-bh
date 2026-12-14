import { Store, CarFront, KeyRound, ShieldCheck } from "lucide-react";

const benefits = [
  {
    icon: Store,
    title: "Loja física",
    description: "No bairro Serra, em BH",
  },
  {
    icon: CarFront,
    title: "Atendimento a domicílio",
    description: "Consulte sua região",
  },
  {
    icon: KeyRound,
    title: "Serviços especializados",
    description: "Chaves e amolação",
  },
  {
    icon: ShieldCheck,
    title: "Segurança e confiança",
    description: "Atendimento profissional",
  },
];

export default function Benefits() {
  return (
    <section aria-label="Diferenciais do chaveiro" className="bg-primary">
      <div className="container-site grid grid-cols-2 gap-7 py-8 lg:grid-cols-4 lg:gap-5">
        {benefits.map(benefit => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="flex flex-col items-center gap-3 text-center text-secondary xl:flex-row xl:text-left"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10">
                <Icon size={27} strokeWidth={1.8} />
              </div>

              <div>
                <h2 className="font-heading text-sm font-bold lg:text-base">
                  {benefit.title}
                </h2>

                <p className="mt-1 text-xs text-secondary/80">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
