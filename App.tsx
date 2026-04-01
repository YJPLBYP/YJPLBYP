/**
 * App.tsx - Main application router
 * Design: Hacker Zine - GitHub dark color scheme, IBM Plex fonts
 * Routes: Home, PostDetail, Tags, TagDetail, About, 404
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import PostDetail from "@/pages/PostDetail";
import Tags from "@/pages/Tags";
import About from "@/pages/About";
import Typing from "@/pages/Typing";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--background)' }}>
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Layout><Home /></Layout>} />
      <Route path="/typing" component={Typing} />
      <Route path="/posts/:slug" component={() => <Layout><PostDetail /></Layout>} />
      <Route path="/tags" component={() => <Layout><Tags /></Layout>} />
      <Route path="/tags/:tag" component={() => <Layout><Tags /></Layout>} />
      <Route path="/about" component={() => <Layout><About /></Layout>} />
      <Route path="/404" component={() => <Layout><NotFound /></Layout>} />
      <Route component={() => <Layout><NotFound /></Layout>} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
