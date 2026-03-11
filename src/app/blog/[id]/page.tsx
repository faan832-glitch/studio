
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const blogPosts = [
  {
    id: "1",
    title: "Com preparar la teva mercaderia per a un transport segur",
    imageId: "blog-1",
    content: "Preparar correctament la mercaderia és vital per evitar danys durant el transport. En aquest article t'expliquem les millors pràctiques d'embalatge i subjecció.\n\nUtilitza materials de qualitat, assegura't que el pes estigui ben distribuït i etiqueta cada paquet de forma clara per facilitar la seva manipulació.\n\nRecorda que un bon embalatge no només protegeix el producte, sinó que també optimitza l'espai i redueix costos.",
  },
  {
    id: "2",
    title: "Els avantatges del rastreig GPS per a la teva tranquil·litat",
    imageId: "blog-2",
    content: "Saber on es troba el teu enviament en cada moment és un servei indispensable avui dia. La tecnologia GPS ens permet oferir dades en temps real.\n\nGràcies a aquests sistemes, podem preveure retards, optimitzar rutes i oferir una seguretat extra davant de qualsevol incidència.\n\nLa transparència és la clau de la nostra logística, i el rastreig és l'eina que ho fa possible.",
  },
  {
    id: "3",
    title: "Claus i recomanacions per a enviaments internacionals d'èxit",
    imageId: "blog-3",
    content: "L'exportació i importació requereixen una documentació precisa i el coneixement de les normatives de cada país.\n\nDes dels codis aranzelaris fins a les assegurances de transport, t'ajudem a navegar pel complex món del comerç internacional.\n\nUna planificació adequada és el primer pas per connectar el teu negoci amb el món sencer.",
  },
];

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }));
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = blogPosts.find((p) => p.id === params.id);
  const imageData = post ? PlaceHolderImages.find((img) => img.id === post.imageId) : undefined;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 py-12 md:py-24">
        <div className="container">
          {post && (
            <article className="mx-auto max-w-4xl">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl font-headline mb-4">
                {post.title}
              </h1>
              {imageData && (
                <div className="relative h-96 w-full mb-8 rounded-lg overflow-hidden">
                  <Image
                    src={imageData.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover"
                    data-ai-hint={imageData.imageHint}
                  />
                </div>
              )}
              <div className="prose prose-lg max-w-none text-muted-foreground">
                {post.content.split('\n\n').map((p, i) => <p key={i} className="mb-4">{p}</p>)}
              </div>
            </article>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
