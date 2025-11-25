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
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Herramienta de IA</div>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl font-headline">
                Optimizador de Rutas de Envío
              </h1>
              <p className="text-muted-foreground md:text-xl">
                Utiliza la inteligencia artificial para encontrar la ruta más eficiente basada en datos en tiempo real.
              </p>
            </div>
            <RouteOptimizerForm />
          </div>
        </div>
      </main>
    </div>
  );
}
