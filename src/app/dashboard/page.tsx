import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { UserProfile } from "./user-profile";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-secondary py-12 md:py-24">
        <div className="container">
          <UserProfile />
        </div>
      </main>
      <Footer />
    </div>
  );
}
