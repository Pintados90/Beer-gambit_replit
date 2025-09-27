import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery, useMutation } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import TournamentForm from "@/components/TournamentForm";
import ChessBoard from "@/components/ChessBoard";
import GameTimer from "@/components/GameTimer";
import TournamentDashboard from "@/components/TournamentDashboard";
import { apiRequest } from "./lib/queryClient";

type ViewType = "tournament" | "game" | "dashboard";

function ChessTournamentApp() {
  const [currentView, setCurrentView] = useState<ViewType>("tournament");
  const { toast } = useToast();

  // Fetch matches from backend
  const { data: matches = [], isLoading, refetch } = useQuery({
    queryKey: ['/api/matches'],
    queryFn: () => fetch('/api/matches').then(res => res.json()),
  });

  // Create match mutation
  const createMatchMutation = useMutation({
    mutationFn: async (matchData: any) => {
      const response = await fetch('/api/matches', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(matchData),
      });
      if (!response.ok) {
        throw new Error('Failed to create match');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/matches'] });
      toast({
        title: "Match Recorded",
        description: "Tournament match has been successfully recorded.",
      });
    },
    onError: (error) => {
      console.error('Failed to create match:', error);
      toast({
        title: "Error",
        description: "Failed to record match. Please try again.",
        variant: "destructive"
      });
    },
  });

  const handleMatchSubmit = (matchData: any) => {
    createMatchMutation.mutate(matchData);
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
              <TournamentForm 
                onSubmit={handleMatchSubmit} 
                isSubmitting={createMatchMutation.isPending}
              />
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
            <TournamentDashboard 
              matches={matches} 
              isLoading={isLoading}
              onRefresh={() => refetch()}
            />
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