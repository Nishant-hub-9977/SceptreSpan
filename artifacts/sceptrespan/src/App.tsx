import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import AuthGate from "@/pages/auth-gate";
import AuditShare from "@/pages/audit-share";
import { useAuth } from "@workspace/replit-auth-web";
import { ThemeProvider } from "@/lib/theme";
import { GuestProvider, useGuestMode } from "@/lib/guest-mode";

const queryClient = new QueryClient();

function AuthenticatedRouter() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppInner() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const { isGuest, enterGuestMode } = useGuestMode();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <span className="h-6 w-6 rounded-full border-2 border-emerald-500/30 border-t-emerald-400 animate-spin" />
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/audit/:token" component={AuditShare} />
            {isAuthenticated || isGuest ? (
              <Route>
                <AuthenticatedRouter />
              </Route>
            ) : (
              <Route>
                <AuthGate onLogin={login} onGuest={enterGuestMode} />
              </Route>
            )}
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <GuestProvider>
        <AppInner />
      </GuestProvider>
    </ThemeProvider>
  );
}

export default App;
