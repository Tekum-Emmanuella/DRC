import { Layout } from "@/components/Layout";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Profile() {
  const { user, isLoading, logout } = useAuth();

  if (isLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  if (!user) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
           <h2 className="text-2xl font-bold mb-4">Please Log In</h2>
           <p className="text-muted-foreground mb-6">You need an account to view your profile.</p>
           <Button asChild className="btn-primary">
              <a href="/api/login">Login with Replit</a>
           </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-display font-bold mb-8">My Profile</h1>
        
        <Card className="mb-8 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/80 to-secondary/80" />
          <div className="px-8 pb-8">
            <div className="relative -mt-16 mb-4">
              <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
                <AvatarImage src={user.profileImageUrl || undefined} />
                <AvatarFallback className="text-4xl">{user.username?.substring(0,2).toUpperCase()}</AvatarFallback>
              </Avatar>
            </div>
            
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold">{user.firstName} {user.lastName}</h2>
                <p className="text-muted-foreground">@{user.username}</p>
              </div>
              <Button variant="outline" onClick={() => logout()}>Log Out</Button>
            </div>
          </div>
        </Card>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
               <CardTitle>Digital CV</CardTitle>
            </CardHeader>
            <CardContent>
               <p className="text-muted-foreground text-sm italic">
                  Skills and bio features coming soon.
               </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
