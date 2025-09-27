import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/Navigation";
import TournamentForm from "@/components/TournamentForm";
import ChessBoard from "@/components/ChessBoard";
import GameTimer from "@/components/GameTimer";
import TournamentDashboard from "@/components/TournamentDashboard";

type ViewType = "tournament" | "game" | "dashboard";

function ChessTournamentApp() {
  const [currentView, setCurrentView] = useState<ViewType>("tournament");
  const [matches, setMatches] = useState<any[]>([]);

  const handleMatchSubmit = (matchData: any) => {
    const newMatch = {
      ...matchData,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setMatches(prev => [newMatch, ...prev]);
    console.log("Match added to tournament:", newMatch);
  };

  const handleMove = (from: string, to: string, moveResult: any) => {
    console.log(`Chess move: ${from} to ${to}`, moveResult);
  };

  const handleTimeUp = (player: "white" | "black") => {
    console.log(`${player} player ran out of time!`);
    // TODO: Connect to match recording system
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-center mb-2">
            Chess Tournament Manager
          </h1>
          <p className="text-muted-foreground text-center">
            Manage tournaments, play live games, and track results
          </p>
        </div>

        {/* Navigation */}
        <div className="mb-8">
          <Navigation 
            currentView={currentView} 
            onViewChange={setCurrentView} 
          />
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {currentView === "tournament" && (
            <div className="flex justify-center">
              <TournamentForm onSubmit={handleMatchSubmit} />
            </div>
          )}

          {currentView === "game" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Chess Board - Takes up 2 columns on large screens */}
              <div className="lg:col-span-2 flex justify-center">
                <ChessBoard onMove={handleMove} />
              </div>
              
              {/* Game Timer - Takes up 1 column */}
              <div className="flex justify-center lg:justify-start">
                <GameTimer onTimeUp={handleTimeUp} />
              </div>
            </div>
          )}

          {currentView === "dashboard" && (
            <TournamentDashboard matches={matches} />
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-muted-foreground">
          <p>Chess Tournament Manager - Track matches, play games, analyze results</p>
        </footer>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={ChessTournamentApp} />
      <Route path="/tournament" component={ChessTournamentApp} />
      <Route path="/game" component={ChessTournamentApp} />
      <Route path="/dashboard" component={ChessTournamentApp} />
      <Route>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
            <p className="text-muted-foreground mb-4">
              The page you're looking for doesn't exist.
            </p>
            <a href="/" className="text-primary hover:underline">
              Go back to Tournament Manager
            </a>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}