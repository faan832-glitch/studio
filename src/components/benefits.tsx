import { Clock, ShieldCheck, MapPin, Award, Users, Smile } from "lucide-react";

const benefits = [
  {
    icon: <Clock className="h-10 w-10 text-primary" />,
    title: "Puntualidad garantizada",
    description: "Cumplimos con los plazos de entrega acordados.",
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: "Seguro de mercancía",
    description: "Todos nuestros envíos están protegidos.",
  },
  {
    icon: <MapPin className="h-10 w-10 text-primary" />,
    title: "Monitoreo GPS 24/7",
    description: "Sigue tu envío en tiempo real en todo momento.",
  },
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: "Conductores certificados",
    description: "Profesionales experimentados y calificados.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Precios competitivos",
    description: "Las mejores tarifas sin comprometer la calidad.",
  },
  {
    icon: <Smile className="h-10 w-10 text-primary" />,
    title: "Atención personalizada",
    description: "Un equipo dedicado a resolver tus necesidades.",
  },
];

export function Benefits() {
  return (
    <section id="empresa" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Por qué elegirnos</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Tu confianza es nuestra prioridad
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Nos esforzamos por ofrecer un servicio excepcional que supere tus expectativas en cada envío.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex flex-col items-center text-center gap-4 p-6 rounded-lg bg-background shadow-sm">
              {benefit.icon}
              <h3 className="text-xl font-bold">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
