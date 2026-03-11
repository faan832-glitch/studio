import { Clock, ShieldCheck, MapPin, Award, Users, Smile } from "lucide-react";

const benefits = [
  {
    icon: <Clock className="h-10 w-10 text-primary" />,
    title: "Puntualitat garantida",
    description: "Complim amb els terminis de lliurament acordats.",
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: "Assegurança de mercaderia",
    description: "Tots els nostres enviaments estan protegits.",
  },
  {
    icon: <MapPin className="h-10 w-10 text-primary" />,
    title: "Monitoratge GPS 24/7",
    description: "Segueix el teu enviament en temps real en tot moment.",
  },
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: "Conductors certificats",
    description: "Professionals experimentats i qualificats.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Preus competitius",
    description: "Les millors tarifes sense comprometre la qualitat.",
  },
  {
    icon: <Smile className="h-10 w-10 text-primary" />,
    title: "Atenció personalitzada",
    description: "Un equip dedicat a resoldre les teves necessitats.",
  },
];

export function Benefits() {
  return (
    <section id="empresa" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Per què escollir-nos</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            La teva confiança és la nostra prioritat
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Ens esforcem per oferir un servei excepcional que superi les teves expectatives en cada enviament.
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
