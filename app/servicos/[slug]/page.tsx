import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { serviceDetails, getServiceDetail } from "@/data/serviceDetails";

import { company } from "@/data/company";
import { Suspense } from "react";

import ServiceHero from "@/components/services/ServiceHero";
import ServiceBenefits from "@/components/services/ServiceBenefits";
import ServiceSolution from "@/components/services/ServiceSolution";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

import FAQSchema from "@/components/seo/FAQSchema";

// ==========================================
// TIPAGEM
// ==========================================

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// ==========================================
// PÁGINAS ESTÁTICAS
// ==========================================

export function generateStaticParams() {
  return serviceDetails.map(service => ({
    slug: service.slug,
  }));
}

// ==========================================
// SEO DINÂMICO
// ==========================================

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;

  const service = getServiceDetail(slug);

  if (!service) {
    return {
      title: "Serviço não encontrado",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const pagePath = `/servicos/${service.slug}`;

  return {
    title: service.seoTitle,

    description: service.seoDescription,

    ...(company.website
      ? {
          alternates: {
            canonical: pagePath,
          },
        }
      : {}),

    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      type: "website",
      locale: "pt_BR",
      siteName: company.name,

      ...(company.website
        ? {
            url: pagePath,
            images: [
              {
                url: service.hero.image,
                alt: service.hero.badge,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,

      ...(company.website
        ? {
            images: [service.hero.image],
          }
        : {}),
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

// ==========================================
// PÁGINA DO SERVIÇO
// ==========================================

// ==========================================
// CONTEÚDO DINÂMICO DO SERVIÇO
// ==========================================

async function ServiceContent({ params }: ServicePageProps) {
  const { slug } = await params;

  const service = getServiceDetail(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <FAQSchema faqs={service.faqs} />

      <ServiceHero service={service} />

      <ServiceBenefits service={service} />

      <ServiceSolution service={service} />

      <ServiceFAQ service={service} />

      <ServiceCTA service={service} />
    </>
  );
}

// ==========================================
// FALLBACK DE CARREGAMENTO
// ==========================================

function ServiceLoading() {
  return (
    <div
      role="status"
      aria-label="Carregando serviço"
      className="motion-safe:animate-pulse"
    >
      <div className="min-h-120 bg-secondary lg:min-h-135">
        <div className="container-site py-24">
          <div className="mb-6 h-8 w-48 rounded-full bg-white/10" />

          <div className="mb-4 h-12 w-full max-w-xl rounded-lg bg-white/10" />

          <div className="mb-6 h-12 w-full max-w-md rounded-lg bg-white/10" />

          <div className="h-5 w-full max-w-lg rounded bg-white/10" />

          <div className="mt-8 h-14 w-56 rounded-lg bg-primary/30" />
        </div>
      </div>

      <div className="h-20 bg-primary" />

      <div className="container-site py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="h-72 rounded-xl bg-gray-100" />
          <div className="h-72 rounded-xl bg-gray-100" />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// PÁGINA DO SERVIÇO
// ==========================================

export default function ServicePage({ params }: ServicePageProps) {
  return (
    <main>
      <Suspense fallback={<ServiceLoading />}>
        <ServiceContent params={params} />
      </Suspense>
    </main>
  );
}
