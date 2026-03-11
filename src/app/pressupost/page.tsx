
import { Header } from "@/components/header";
import { QuoteForm } from "@/components/quote-form";
import { Tracking } from "@/components/tracking";
import { Footer } from "@/components/footer";

export default function PressupostPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <QuoteForm />
        <Tracking />
      </main>
      <Footer />
    </div>
  );
}
