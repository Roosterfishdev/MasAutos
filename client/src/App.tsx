import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./contexts/AuthContext";
import { LikesProvider } from "./contexts/LikesContext";
import { ComparisonProvider } from "./contexts/ComparisonContext";
import ComparisonBar from "./components/comparison/ComparisonBar";
import ComparisonModal from "./components/comparison/ComparisonModal";
import WelcomePageManager from "./components/WelcomePageManager";
import Home from "@/pages/home";
import BuyPage from "@/pages/buy";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import AuthSignup from "@/pages/auth-signup";
import Onboarding from "@/pages/onboarding";
import Dashboard from "@/pages/dashboard";
import AddCar from "@/pages/add-car";
import CarDetails from "@/pages/car-details";
import DealershipPage from "@/pages/dealership";
import ManageInventory from "@/pages/manage-inventory";
import Analytics from "@/pages/analytics";
import ProfileEdit from "@/pages/profile-edit";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/buy" component={BuyPage} />
      <Route path="/used-cars" component={BuyPage} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={AuthSignup} />
      <Route path="/signup-old" component={Signup} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/add-car" component={AddCar} />
      <Route path="/car/:slug" component={CarDetails} />
      <Route path="/agency/:slug" component={DealershipPage} />
      {/* Legacy routes for backwards compatibility */}
      <Route path="/dealership/:id" component={DealershipPage} />
      <Route path="/manage-inventory" component={ManageInventory} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/profile/edit" component={ProfileEdit} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <LikesProvider>
            <ComparisonProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
              <ComparisonBar />
              <ComparisonModal />
              <WelcomePageManager />
            </TooltipProvider>
            </ComparisonProvider>
          </LikesProvider>
        </AuthProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
