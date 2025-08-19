import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import OutreachAutomation from "./pages/OutreachAutomation";
import CandidateSourcing from "./pages/CandidateSourcing";
import ReEngagement from "./pages/ReEngagement";
import PlacementsCompliance from "./pages/PlacementsCompliance";
import MarketingEngine from "./pages/MarketingEngine";
import InsightsDashboard from "./pages/InsightsDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/outreach" element={<OutreachAutomation />} />
            <Route path="/sourcing" element={<CandidateSourcing />} />
            <Route path="/reengagement" element={<ReEngagement />} />
            <Route path="/placements" element={<PlacementsCompliance />} />
            <Route path="/marketing" element={<MarketingEngine />} />
            <Route path="/insights" element={<InsightsDashboard />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
