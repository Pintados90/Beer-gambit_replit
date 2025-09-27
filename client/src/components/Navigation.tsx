import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Play, BarChart3 } from "lucide-react";

interface NavigationProps {
  currentView: "tournament" | "game" | "dashboard";
  onViewChange: (view: "tournament" | "game" | "dashboard") => void;
}

export default function Navigation({ currentView, onViewChange }: NavigationProps) {
  const navItems = [
    {
      id: "tournament" as const,
      label: "Tournament Management",
      icon: Trophy,
      description: "Record match results"
    },
    {
      id: "game" as const,
      label: "Live Game",
      icon: Play,
      description: "Play with board & timer"
    },
    {
      id: "dashboard" as const,
      label: "Dashboard",
      icon: BarChart3,
      description: "View tournament stats"
    }
  ];

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <Button
                key={item.id}
                onClick={() => {
                  console.log(`Navigating to ${item.id}`);
                  onViewChange(item.id);
                }}
                data-testid={`nav-${item.id}`}
                variant={isActive ? "default" : "outline"}
                className={`
                  h-auto p-4 flex flex-col items-center gap-3 transition-all
                  ${isActive ? 'ring-2 ring-primary/20' : 'hover-elevate'}
                `}
              >
                <IconComponent className="w-8 h-8" />
                <div className="text-center">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {item.description}
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}