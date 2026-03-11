
import { Header } from "@/components/header";
import { Benefits } from "@/components/benefits";
import { ForBusiness } from "@/components/for-business";
import { Testimonials } from "@/components/testimonials";
import { Footer } from "@/components/footer";

export default function NosaltresPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <Benefits />
        <Testimonials />
        <ForBusiness />
      </main>
      <Footer />
    </div>
  );
}
