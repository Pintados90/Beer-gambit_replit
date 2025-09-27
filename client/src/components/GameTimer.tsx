import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Play, Pause, Square, RotateCcw } from "lucide-react";

interface GameTimerProps {
  onTimeUp?: (player: 'white' | 'black') => void;
}

export default function GameTimer({ onTimeUp }: GameTimerProps) {
  const [whiteTime, setWhiteTime] = useState(15 * 60); // 15 minutes in seconds
  const [blackTime, setBlackTime] = useState(15 * 60);
  const [initialMinutes, setInitialMinutes] = useState(15);
  const [isRunning, setIsRunning] = useState(false);
  const [currentPlayer, setCurrentPlayer] = useState<'white' | 'black'>('white');
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        if (currentPlayer === 'white') {
          setWhiteTime(prev => {
            if (prev <= 1) {
              setIsRunning(false);
              onTimeUp?.('white');
              return 0;
            }
            return prev - 1;
          });
        } else {
          setBlackTime(prev => {
            if (prev <= 1) {
              setIsRunning(false);
              onTimeUp?.('black');
              return 0;
            }
            return prev - 1;
          });
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, currentPlayer, onTimeUp]);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    setIsRunning(!isRunning);
    console.log(isRunning ? 'Timer paused' : 'Timer started');
  };

  const handleSwitchPlayer = () => {
    setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white');
    console.log(`Switched to ${currentPlayer === 'white' ? 'black' : 'white'} player`);
  };

  const handleReset = () => {
    setIsRunning(false);
    const timeInSeconds = initialMinutes * 60;
    setWhiteTime(timeInSeconds);
    setBlackTime(timeInSeconds);
    setCurrentPlayer('white');
    console.log('Timer reset');
  };

  const handleSetTime = () => {
    const timeInSeconds = initialMinutes * 60;
    setWhiteTime(timeInSeconds);
    setBlackTime(timeInSeconds);
    setIsRunning(false);
    setCurrentPlayer('white');
    console.log(`Timer set to ${initialMinutes} minutes`);
  };

  const isTimeRunningOut = (time: number) => time <= 60; // Less than 1 minute

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Game Timer</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Timer setup */}
        <div className="space-y-2">
          <Label htmlFor="timerMinutes">Timer Minutes</Label>
          <div className="flex gap-2">
            <Input
              id="timerMinutes"
              data-testid="input-timer-minutes"
              type="number"
              min="1"
              max="180"
              value={initialMinutes}
              onChange={(e) => setInitialMinutes(parseInt(e.target.value) || 1)}
              className="flex-1"
            />
            <Button
              onClick={handleSetTime}
              data-testid="button-set-time"
              variant="outline"
              disabled={isRunning}
            >
              Set
            </Button>
          </div>
        </div>

        {/* Player timers */}
        <div className="space-y-4">
          {/* White player */}
          <div className={`
            p-4 rounded-lg border-2 transition-all
            ${currentPlayer === 'white' && isRunning 
              ? 'border-primary bg-primary/5' 
              : 'border-border bg-card'
            }
            ${whiteTime === 0 ? 'border-destructive bg-destructive/10' : ''}
          `}>
            <div className="flex items-center justify-between">
              <span className="font-medium">White Player</span>
              <span 
                className={`
                  text-2xl font-mono font-bold
                  ${isTimeRunningOut(whiteTime) ? 'text-destructive' : 'text-foreground'}
                `}
                data-testid="time-white"
              >
                {formatTime(whiteTime)}
              </span>
            </div>
          </div>

          {/* Black player */}
          <div className={`
            p-4 rounded-lg border-2 transition-all
            ${currentPlayer === 'black' && isRunning 
              ? 'border-primary bg-primary/5' 
              : 'border-border bg-card'
            }
            ${blackTime === 0 ? 'border-destructive bg-destructive/10' : ''}
          `}>
            <div className="flex items-center justify-between">
              <span className="font-medium">Black Player</span>
              <span 
                className={`
                  text-2xl font-mono font-bold
                  ${isTimeRunningOut(blackTime) ? 'text-destructive' : 'text-foreground'}
                `}
                data-testid="time-black"
              >
                {formatTime(blackTime)}
              </span>
            </div>
          </div>
        </div>

        {/* Control buttons */}
        <div className="grid grid-cols-3 gap-2">
          <Button
            onClick={handlePlayPause}
            data-testid="button-play-pause"
            variant={isRunning ? "destructive" : "default"}
            className="flex items-center gap-2"
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isRunning ? 'Pause' : 'Start'}
          </Button>
          
          <Button
            onClick={handleSwitchPlayer}
            data-testid="button-switch-player"
            variant="outline"
            disabled={!isRunning}
            className="flex items-center gap-2"
          >
            <Square className="w-4 h-4" />
            Switch
          </Button>
          
          <Button
            onClick={handleReset}
            data-testid="button-reset-timer"
            variant="outline"
            className="flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>

        {/* Game status */}
        {(whiteTime === 0 || blackTime === 0) && (
          <div className="text-center p-3 bg-destructive/10 border border-destructive rounded-lg">
            <span className="font-bold text-destructive">
              {whiteTime === 0 ? 'Black Wins on Time!' : 'White Wins on Time!'}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}