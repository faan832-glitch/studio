
import { Header } from "@/components/header";
import { RoutesCoverage } from "@/components/routes-coverage";
import { Footer } from "@/components/footer";

export default function RutesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <RoutesCoverage />
      </main>
      <Footer />
    </div>
  );
}
