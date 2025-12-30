import { Link, useLocation } from "wouter";
import { Home, Info, Briefcase, Heart, ShoppingBag, User, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/info-hub", label: "Info Hub", icon: Info },
    { href: "/skills-gigs", label: "Skills", icon: Briefcase },
    { href: "/health-connect", label: "Health", icon: Heart },
    { href: "/market", label: "Market", icon: ShoppingBag },
  ];

  return (
    <>
      {/* Desktop Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 hidden md:block">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-600 to-yellow-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">K</span>
            </div>
            <span className="text-xl font-bold tracking-tight">KamerLink</span>
          </Link>
          
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href} 
                className={`flex items-center space-x-2 transition-colors hover:text-primary ${
                  location === item.href ? "text-primary font-bold" : "text-muted-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                 <Link href="/profile" className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary">
                    <User className="h-4 w-4" />
                    <span>{user.firstName || user.username}</span>
                 </Link>
                 <Button variant="ghost" size="sm" onClick={() => logout()}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                 </Button>
              </div>
            ) : (
              <Button asChild className="btn-primary">
                <a href="/api/login">Login</a>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t shadow-lg pb-safe">
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href} 
              className={`flex flex-col items-center justify-center space-y-1 ${
                location === item.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <item.icon className={`h-5 w-5 ${location === item.href ? "stroke-[2.5px]" : "stroke-2"}`} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
