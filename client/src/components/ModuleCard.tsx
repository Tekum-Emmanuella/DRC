import { Link } from "wouter";
import { ArrowRight, LucideIcon } from "lucide-react";

interface ModuleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: string;
  delay?: string;
}

export function ModuleCard({ title, description, icon: Icon, href, color, delay = "stagger-1" }: ModuleCardProps) {
  return (
    <Link href={href}>
      <div className={`group relative overflow-hidden rounded-2xl bg-card p-6 shadow-md transition-all hover:shadow-xl hover:-translate-y-1 border border-border/50 animate-enter ${delay}`}>
        <div className={`absolute right-0 top-0 h-24 w-24 translate-x-8 translate-y--8 rounded-full opacity-10 ${color}`} />
        
        <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${color} bg-opacity-20 text-foreground`}>
          <Icon className="h-6 w-6 text-foreground" />
        </div>
        
        <h3 className="mb-2 text-xl font-bold">{title}</h3>
        <p className="mb-6 text-sm text-muted-foreground leading-relaxed">{description}</p>
        
        <div className="flex items-center text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">
          Explore
          <ArrowRight className="ml-2 h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}
