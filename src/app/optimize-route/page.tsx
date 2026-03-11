import { Header } from "@/components/header";
import { RouteOptimizerForm } from "./route-optimizer-form";

export default function OptimizeRoutePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-secondary py-12 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="space-y-4 text-center mb-12">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Eina d'IA</div>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl font-headline">
                Optimitzador de rutes d'enviament
              </h1>
              <p className="text-muted-foreground md:text-xl">
                Utilitza la intel·ligència artificial per trobar la ruta més eficient basada en dades en temps real.
              </p>
            </div>
            <RouteOptimizerForm />
          </div>
        </div>
      </main>
    </div>
  );
}
