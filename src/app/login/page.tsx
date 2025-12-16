import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-secondary py-12 md:py-24">
        <div className="container flex items-center justify-center">
          <div className="mx-auto w-full max-w-md">
            <div className="space-y-4 text-center mb-8">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">
                Accés d'Usuari
              </h1>
              <p className="text-muted-foreground md:text-xl">
                Introdueix les teves credencials per accedir al teu panell.
              </p>
            </div>
            <LoginForm />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
