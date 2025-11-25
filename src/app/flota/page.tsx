import { Header } from "@/components/header";
import { Fleet } from "@/components/fleet";
import { Footer } from "@/components/footer";

export default function FlotaPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <Fleet />
      </main>
      <Footer />
    </div>
  );
}
