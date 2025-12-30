import { Layout } from "@/components/Layout";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, User, LogOut } from "lucide-react";

export default function Profile() {
  const { user, isLoading, logout, isLoggingOut } = useAuth();

  if (isLoading) return (
    <Layout>
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="animate-spin h-8 w-8 text-primary" />
      </div>
    </Layout>
  );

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
        
        <Card className="surface-elevated-2 mb-8 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/80 via-secondary/80 to-accent/60" />
          <div className="px-8 pb-8">
            <div className="relative -mt-16 mb-4">
              <Avatar className="h-32 w-32 border-4 border-white dark:border-slate-900 shadow-elevation-3">
                <AvatarImage src={user.profileImageUrl || undefined} />
                <AvatarFallback className="text-4xl bg-primary text-primary-foreground">
                  {(user.firstName?.[0] || "U").toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
            
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold">{user.firstName || "User"} {user.lastName || ""}</h2>
                <p className="text-muted-foreground">Account holder</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid gap-6">
          <Card className="surface-elevated-2">
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="form-label block mb-2">Email</label>
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg border">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-mono">{user.email || "No email provided"}</span>
                </div>
              </div>
              <div>
                <label className="form-label block mb-2">User ID</label>
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg border">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-mono">{user.id}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="surface-elevated-2">
            <CardHeader>
               <CardTitle>Digital CV</CardTitle>
            </CardHeader>
            <CardContent>
               <p className="text-muted-foreground text-sm italic">
                  Skills and bio features coming soon. Enhance your profile to get more opportunities!
               </p>
            </CardContent>
          </Card>

          <Button 
            onClick={() => logout()} 
            variant="destructive" 
            disabled={isLoggingOut}
            className="w-full"
            size="lg"
          >
            {isLoggingOut ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Logging out...
              </>
            ) : (
              <>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </>
            )}
          </Button>
        </div>
      </div>
    </Layout>
  );
}
