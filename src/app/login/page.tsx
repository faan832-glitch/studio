import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-slate-50 py-12 md:py-24">
        <div className="container flex items-center justify-center px-4">
          <div className="mx-auto w-full max-w-md">
            <div className="space-y-4 text-center mb-10">
              <h1 className="text-4xl font-black tracking-tight sm:text-6xl font-headline text-primary">
                Àrea de Clients
              </h1>
              <p className="text-slate-500 md:text-xl font-medium">
                Identifica't per gestionar els teus enviaments i logística.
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
