import { Layout } from "@/components/Layout";
import { ModuleCard } from "@/components/ModuleCard";
import { Info, Briefcase, Heart, ShoppingBag, ShieldAlert } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function Home() {
  const { user } = useAuth();

  return (
    <Layout>
      <section className="mb-12 text-center pt-8">
        <h1 className="text-4xl font-display font-extrabold tracking-tight sm:text-5xl md:text-6xl mb-4 bg-gradient-to-r from-green-700 via-red-600 to-yellow-500 bg-clip-text text-transparent pb-2">
          Empowering Cameroon, <br /> Digitally.
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Your one-stop platform for verified information, job opportunities, healthcare access, and local commerce.
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
        <ModuleCard 
          title="Info Hub" 
          description="Verified civic guides, birth certificates, and essential public documents."
          icon={Info}
          href="/info-hub"
          color="bg-blue-500"
          delay="stagger-1"
        />
        <ModuleCard 
          title="Skills & Gigs" 
          description="Find work or hire talent. Connect with opportunities across the country."
          icon={Briefcase}
          href="/skills-gigs"
          color="bg-green-500"
          delay="stagger-2"
        />
        <ModuleCard 
          title="Health Connect" 
          description="Locate hospitals, clinics, and pharmacies in your district instantly."
          icon={Heart}
          href="/health-connect"
          color="bg-red-500"
          delay="stagger-3"
        />
        <ModuleCard 
          title="Made in 237" 
          description="Support local. Buy and sell authentic Cameroonian products."
          icon={ShoppingBag}
          href="/market"
          color="bg-yellow-500"
          delay="stagger-4"
        />
      </section>

      <section className="rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 md:p-12 text-center text-white shadow-2xl overflow-hidden relative">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="0" cy="0" r="40" fill="white" />
                <circle cx="100" cy="100" r="40" fill="white" />
            </svg>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <ShieldAlert className="w-12 h-12 text-red-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Report Issues Safely</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Witness corruption or infrastructure problems? Submit a report anonymously and help build a better community.
          </p>
          <a href="/info-hub" className="inline-flex items-center justify-center px-8 py-3 text-base font-semibold text-white bg-red-600 rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-900/20">
            Make a Report
          </a>
        </div>
      </section>
    </Layout>
  );
}
