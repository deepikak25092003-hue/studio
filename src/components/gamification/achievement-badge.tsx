import type { Achievement } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { cn } from '@/lib/utils';
import { Lock } from 'lucide-react';

interface AchievementBadgeProps {
  achievement: Achievement;
}

export function AchievementBadge({ achievement }: AchievementBadgeProps) {
  const { title, description, icon: Icon, unlocked } = achievement;
  return (
    <Card
      className={cn(
        'transition-all',
        !unlocked && 'bg-muted/50 text-muted-foreground'
      )}
    >
      <CardHeader>
        <div
          className={cn(
            'mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary',
            !unlocked && 'bg-gray-300 text-gray-500'
          )}
        >
          {unlocked ? <Icon className="h-8 w-8" /> : <Lock className="h-8 w-8" />}
        </div>
        <CardTitle
          className={cn(
            'text-center text-lg',
            !unlocked && 'text-muted-foreground'
          )}
        >
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-center">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
