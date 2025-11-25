import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ana García",
    company: "Tech Solutions Inc.",
    comment:
      "El servicio de SwiftShip es impecable. Siempre puntuales y con un seguimiento en tiempo real que nos da una tranquilidad inmensa. ¡Totalmente recomendados!",
    imageId: "testimonial-1",
  },
  {
    name: "Carlos Rodríguez",
    company: "Manufacturas Globales",
    comment:
      "Manejan nuestra carga pesada con un profesionalismo increíble. La logística es compleja y ellos la hacen parecer sencilla. Un socio estratégico para nosotros.",
    imageId: "testimonial-2",
  },
  {
    name: "Laura Martínez",
    company: "E-commerce Express",
    comment:
      "La paquetería urgente ha sido un cambio total para nuestro negocio. Entregas en 24h que satisfacen a nuestros clientes y nos hacen más competitivos.",
    imageId: "testimonial-3",
  },
];

export function Testimonials() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Testimonios</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Lo que dicen nuestros clientes
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            La satisfacción de nuestros clientes es nuestro mejor aval.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const imageData = PlaceHolderImages.find((img) => img.id === testimonial.imageId);
              return (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col justify-between">
                    <CardContent className="flex flex-col items-center text-center p-6 gap-4">
                      <div className="flex text-accent">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                      <div className="flex items-center gap-4 mt-4">
                        {imageData && (
                           <Avatar>
                            <AvatarImage src={imageData.imageUrl} alt={testimonial.name} data-ai-hint={imageData.imageHint} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        )}
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            )})}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
