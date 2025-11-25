import { Header } from "@/components/header";
import { Blog } from "@/components/blog";
import { Footer } from "@/components/footer";

export default function BlogPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
