import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/Home";
import InfoHub from "@/pages/InfoHub";
import SkillsGigs from "@/pages/SkillsGigs";
import HealthConnect from "@/pages/HealthConnect";
import Ecommerce from "@/pages/Ecommerce";
import Profile from "@/pages/Profile";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/info-hub" component={InfoHub} />
      <Route path="/skills-gigs" component={SkillsGigs} />
      <Route path="/health-connect" component={HealthConnect} />
      <Route path="/market" component={Ecommerce} />
      <Route path="/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
