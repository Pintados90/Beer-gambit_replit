import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface TournamentFormData {
  playerName: string;
  opponentName: string;
  result: "win" | "loss" | "draw" | "";
  weight: string;
  gender: "male" | "female" | "other" | "";
  drink: "wine" | "beer" | "other" | "";
  alcoholPercentage: string;
}

interface TournamentFormProps {
  onSubmit?: (data: TournamentFormData) => void;
  isSubmitting?: boolean;
}

export default function TournamentForm({ onSubmit, isSubmitting = false }: TournamentFormProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState<TournamentFormData>({
    playerName: "",
    opponentName: "",
    result: "",
    weight: "",
    gender: "",
    drink: "",
    alcoholPercentage: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.playerName || !formData.opponentName || !formData.result) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    console.log("Tournament match submitted:", formData);
    onSubmit?.(formData);
    
    // Toast will be shown by parent component after successful API call

    // Reset form
    setFormData({
      playerName: "",
      opponentName: "",
      result: "",
      weight: "",
      gender: "",
      drink: "",
      alcoholPercentage: "",
    });
  };

  const updateField = <K extends keyof TournamentFormData>(
    field: K,
    value: TournamentFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Record Tournament Match</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="playerName">Player Name *</Label>
              <Input
                id="playerName"
                data-testid="input-player-name"
                value={formData.playerName}
                onChange={(e) => updateField("playerName", e.target.value)}
                placeholder="Enter player name"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="opponentName">Opponent Name *</Label>
              <Input
                id="opponentName"
                data-testid="input-opponent-name"
                value={formData.opponentName}
                onChange={(e) => updateField("opponentName", e.target.value)}
                placeholder="Enter opponent name"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="result">Match Result *</Label>
              <Select
                value={formData.result}
                onValueChange={(value) => updateField("result", value as any)}
                required
              >
                <SelectTrigger data-testid="select-result">
                  <SelectValue placeholder="Select result" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="win">Win</SelectItem>
                  <SelectItem value="loss">Loss</SelectItem>
                  <SelectItem value="draw">Draw</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                data-testid="input-weight"
                type="number"
                value={formData.weight}
                onChange={(e) => updateField("weight", e.target.value)}
                placeholder="70"
                step="0.1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => updateField("gender", value as any)}
              >
                <SelectTrigger data-testid="select-gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="drink">Drinking</Label>
              <Select
                value={formData.drink}
                onValueChange={(value) => updateField("drink", value as any)}
              >
                <SelectTrigger data-testid="select-drink">
                  <SelectValue placeholder="Select drink" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wine">Wine</SelectItem>
                  <SelectItem value="beer">Beer</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="alcoholPercentage">Alcohol %</Label>
              <Input
                id="alcoholPercentage"
                data-testid="input-alcohol-percentage"
                type="number"
                value={formData.alcoholPercentage}
                onChange={(e) => updateField("alcoholPercentage", e.target.value)}
                placeholder="12.5"
                step="0.1"
                min="0"
                max="100"
              />
            </div>
          </div>

          <Button 
            type="submit" 
            data-testid="button-submit-match" 
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Recording..." : "Record Match"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}