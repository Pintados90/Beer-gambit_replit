import { useState } from 'react';
import Navigation from '../Navigation';

export default function NavigationExample() {
  const [currentView, setCurrentView] = useState<"tournament" | "game" | "dashboard">("tournament");

  return (
    <div className="p-6">
      <Navigation 
        currentView={currentView} 
        onViewChange={setCurrentView} 
      />
      <div className="mt-4 p-4 bg-muted rounded-md">
        <p className="text-sm text-muted-foreground">
          Current view: <span className="font-medium">{currentView}</span>
        </p>
      </div>
    </div>
  );
}