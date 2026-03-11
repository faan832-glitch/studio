
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: "1",
    title: "Com preparar la teva mercaderia per a un transport segur",
    imageId: "blog-1",
  },
  {
    id: "2",
    title: "Els avantatges del rastreig GPS per a la teva tranquil·litat",
    imageId: "blog-2",
  },
  {
    id: "3",
    title: "Claus i recomanacions per a enviaments internacionals d'èxit",
    imageId: "blog-3",
  },
];

export function Blog() {
  return (
    <section id="blog" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Blog i Notícies</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Mantén-te informat
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Consells, notícies i millors pràctiques del món de la logística i el transport.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => {
            const imageData = PlaceHolderImages.find((img) => img.id === post.imageId);
            return (
              <Card key={post.title} className="overflow-hidden group">
                {imageData && (
                  <div className="relative h-56 w-full">
                    <Image
                      src={imageData.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={imageData.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="leading-tight group-hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Link href={`/blog/${post.id}`} className="font-semibold text-primary inline-flex items-center">
                    Llegir més <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
