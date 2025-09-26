import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame } from 'lucide-react';

export function StreakTracker() {
  const currentStreak = 7; // Mock data

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Flame className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Current Streak</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold text-foreground">
          {currentStreak} <span className="text-lg font-medium text-muted-foreground">days</span>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Keep it up to unlock new achievements!
        </p>
      </CardContent>
    </Card>
  );
}
