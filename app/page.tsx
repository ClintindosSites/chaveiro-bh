import Hero from "@/components/home/Hero";
import Benefits from "@/components/home/Benefits";
import Services from "@/components/home/Services";
import About from "@/components/home/About";

import Reviews from "@/components/home/Reviews";
import ServiceAreas from "@/components/home/ServiceAreas";
import HomeService from "@/components/home/HomeService";
import Location from "@/components/home/Location";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Benefits />
      <Services />
      <About />
      <HomeService />
      <ServiceAreas />
      <Reviews />
      <Location />
      <FAQ />
      <CTA />
    </main>
  );
}
