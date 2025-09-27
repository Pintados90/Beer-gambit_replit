import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface Match {
  id: string;
  playerName: string;
  opponentName: string;
  result: "win" | "loss" | "draw";
  weight?: string;
  gender?: string;
  drink?: string;
  alcoholPercentage?: string;
  timestamp: Date;
}

interface TournamentDashboardProps {
  matches?: Match[];
  isLoading?: boolean;
  onRefresh?: () => void;
}

// TODO: Remove mock data when connecting to real backend
const mockMatches: Match[] = [
  {
    id: "1",
    playerName: "Alice Johnson",
    opponentName: "Bob Smith",
    result: "win",
    weight: "65",
    gender: "female",
    drink: "wine",
    alcoholPercentage: "12.5",
    timestamp: new Date("2024-01-15T14:30:00")
  },
  {
    id: "2",
    playerName: "Charlie Brown",
    opponentName: "Diana Wilson",
    result: "draw",
    weight: "78",
    gender: "male",
    drink: "beer",
    alcoholPercentage: "5.2",
    timestamp: new Date("2024-01-15T15:45:00")
  },
  {
    id: "3",
    playerName: "Eve Davis",
    opponentName: "Frank Miller",
    result: "loss",
    weight: "62",
    gender: "female",
    drink: "other",
    alcoholPercentage: "8.0",
    timestamp: new Date("2024-01-15T16:20:00")
  },
  {
    id: "4",
    playerName: "Grace Lee",
    opponentName: "Henry Adams",
    result: "win",
    weight: "58",
    gender: "female",
    drink: "wine",
    alcoholPercentage: "11.8",
    timestamp: new Date("2024-01-15T17:10:00")
  }
];

export default function TournamentDashboard({ 
  matches = [], 
  isLoading = false, 
  onRefresh 
}: TournamentDashboardProps) {
  // TODO: Remove mock data - using real data from backend now
  const displayMatches = matches.length > 0 ? matches : mockMatches;
  const [sortBy, setSortBy] = useState<"timestamp" | "player" | "result">("timestamp");

  // Calculate statistics
  const totalMatches = displayMatches.length;
  const wins = displayMatches.filter(m => m.result === "win").length;
  const losses = displayMatches.filter(m => m.result === "loss").length;
  const draws = displayMatches.filter(m => m.result === "draw").length;

  // Sort matches
  const sortedMatches = [...displayMatches].sort((a, b) => {
    switch (sortBy) {
      case "timestamp":
        return b.timestamp.getTime() - a.timestamp.getTime();
      case "player":
        return a.playerName.localeCompare(b.playerName);
      case "result":
        return a.result.localeCompare(b.result);
      default:
        return 0;
    }
  });

  const getResultBadge = (result: "win" | "loss" | "draw") => {
    const variants = {
      win: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
      loss: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
      draw: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    };
    
    return (
      <Badge className={variants[result]} data-testid={`badge-result-${result}`}>
        {result.toUpperCase()}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold" data-testid="stat-total-matches">{totalMatches}</div>
            <p className="text-sm text-muted-foreground">Total Matches</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600" data-testid="stat-wins">{wins}</div>
            <p className="text-sm text-muted-foreground">Wins</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600" data-testid="stat-losses">{losses}</div>
            <p className="text-sm text-muted-foreground">Losses</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600" data-testid="stat-draws">{draws}</div>
            <p className="text-sm text-muted-foreground">Draws</p>
          </CardContent>
        </Card>
      </div>

      {/* Match History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Recent Matches
            {onRefresh && (
              <button
                onClick={onRefresh}
                data-testid="button-refresh-matches"
                disabled={isLoading}
                className="text-sm px-3 py-1 rounded bg-secondary text-secondary-foreground hover-elevate disabled:opacity-50"
              >
                {isLoading ? "Loading..." : "Refresh"}
              </button>
            )}
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy("timestamp")}
                data-testid="button-sort-time"
                className={`text-sm px-3 py-1 rounded ${
                  sortBy === "timestamp" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover-elevate"
                }`}
              >
                Time
              </button>
              <button
                onClick={() => setSortBy("player")}
                data-testid="button-sort-player"
                className={`text-sm px-3 py-1 rounded ${
                  sortBy === "player" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover-elevate"
                }`}
              >
                Player
              </button>
              <button
                onClick={() => setSortBy("result")}
                data-testid="button-sort-result"
                className={`text-sm px-3 py-1 rounded ${
                  sortBy === "result" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover-elevate"
                }`}
              >
                Result
              </button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">
              Loading matches...
            </div>
          ) : sortedMatches.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No matches recorded yet. Start by recording your first match!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Player</TableHead>
                    <TableHead>Opponent</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Weight</TableHead>
                    <TableHead>Gender</TableHead>
                    <TableHead>Drink</TableHead>
                    <TableHead>Alcohol %</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedMatches.map((match) => (
                    <TableRow key={match.id} data-testid={`row-match-${match.id}`}>
                      <TableCell className="font-medium">{match.playerName}</TableCell>
                      <TableCell>{match.opponentName}</TableCell>
                      <TableCell>{getResultBadge(match.result)}</TableCell>
                      <TableCell>{match.weight ? `${match.weight} kg` : "-"}</TableCell>
                      <TableCell className="capitalize">{match.gender || "-"}</TableCell>
                      <TableCell className="capitalize">{match.drink || "-"}</TableCell>
                      <TableCell>{match.alcoholPercentage ? `${match.alcoholPercentage}%` : "-"}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {match.timestamp.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}