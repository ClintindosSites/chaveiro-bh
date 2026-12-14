import {
  Star,
  Quote,
  MessageSquareQuote,
  ArrowUpRight,
  UserRound,
} from "lucide-react";

import { reviews, googleReviews } from "@/data/reviews";

export default function Reviews() {
  if (reviews.length === 0) return null;

  return (
    <section
      id="avaliacoes"
      aria-labelledby="reviews-title"
      className="section-padding bg-white"
    >
      <div className="container-site">
        {/* CABEÇALHO */}

        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-secondary">
            <MessageSquareQuote size={17} />
            Avaliações de clientes
          </span>

          <h2
            id="reviews-title"
            className="font-heading text-3xl leading-tight font-extrabold text-secondary sm:text-4xl lg:text-5xl"
          >
            O que nossos
            <span className="text-primary-hover"> clientes dizem</span>
          </h2>

          <p className="mt-5 leading-relaxed text-muted lg:text-lg">
            A confiança de quem utiliza nossos serviços é fundamental para nós.
            Confira as experiências de clientes que escolheram nosso chaveiro em
            Belo Horizonte.
          </p>

          {/* NOTA DO GOOGLE */}

          {googleReviews.rating !== null && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <span className="font-heading text-3xl font-extrabold text-secondary">
                {googleReviews.rating.toFixed(1).replace(".", ",")}
              </span>

              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={22}
                    className={
                      index < Math.round(googleReviews.rating!)
                        ? "fill-primary text-primary"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              {googleReviews.total !== null && (
                <span className="text-sm text-muted">
                  {googleReviews.total} avaliações no Google
                </span>
              )}
            </div>
          )}
        </div>

        {/* CARDS DE AVALIAÇÕES */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map(review => (
            <article
              key={review.id}
              className="relative flex h-full flex-col rounded-2xl border border-border bg-light p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* ÍCONE DE ASPAS */}

              <Quote
                size={42}
                className="absolute right-6 top-6 fill-primary/20 text-primary/40"
                aria-hidden="true"
              />

              {/* ESTRELAS */}

              <div
                className="mb-5 flex items-center gap-1"
                aria-label={`${review.rating} de 5 estrelas`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={19}
                    aria-hidden="true"
                    className={
                      index < review.rating
                        ? "fill-primary text-primary"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              {/* DEPOIMENTO */}

              <blockquote className="flex-1 text-sm leading-relaxed text-secondary/80">
                &ldquo;{review.description}&rdquo;
              </blockquote>

              {/* CLIENTE */}

              <div className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20">
                  <UserRound size={23} className="text-secondary" />
                </div>

                <div>
                  <p className="font-heading text-sm font-bold text-secondary">
                    {review.name}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    {review.date || "Avaliação no Google"}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTÃO GOOGLE */}

        {googleReviews.url && (
          <div className="mt-12 text-center">
            <a
              href={googleReviews.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-xl border-2 border-secondary px-7 py-4 font-bold text-secondary transition hover:bg-secondary hover:text-white"
            >
              <Star size={21} />
              Ver avaliações no Google
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
