import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function Tracking() {
  return (
    <section id="seguimiento" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-xl">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold font-headline">Seguimiento de Envíos</CardTitle>
              <CardDescription>Consulta en tiempo real la ubicación de tu envío.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="text"
                  placeholder="Introduce tu número de guía"
                  className="flex-grow text-center sm:text-left"
                />
                <Button type="submit" className="bg-primary hover:bg-primary/90">
                  Rastrear
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
