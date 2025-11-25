import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Tracking } from "@/components/tracking";
import { Fleet } from "@/components/fleet";
import { RoutesCoverage } from "@/components/routes-coverage";
import { Benefits } from "@/components/benefits";
import { Testimonials } from "@/components/testimonials";
import { ForBusiness } from "@/components/for-business";
import { Blog } from "@/components/blog";
import { QuoteForm } from "@/components/quote-form";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Tracking />
        <Fleet />
        <RoutesCoverage />
        <Benefits />
        <Testimonials />
        <ForBusiness />
        <Blog />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
