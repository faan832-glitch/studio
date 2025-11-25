import { Header } from "@/components/header";
import { Services } from "@/components/services";
import { Footer } from "@/components/footer";

export default function ServiciosPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <Services />
      </main>
      <Footer />
    </div>
  );
}
