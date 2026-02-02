import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { UserProfile } from "./user-profile";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-slate-50 py-12 md:py-24">
        <div className="container px-4">
          <UserProfile />
        </div>
      </main>
      <Footer />
    </div>
  );
}
