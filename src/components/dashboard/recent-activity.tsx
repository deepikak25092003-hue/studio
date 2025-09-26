import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockMoodEntries } from '@/lib/data';
import { Badge } from '../ui/badge';
import { getMoodEmoji } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

export function RecentActivity() {
  const recentEntries = mockMoodEntries.slice(0, 3);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Here are your last few mood logs.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentEntries.map(entry => (
            <div key={entry.id} className="flex items-start gap-4">
              <div className="text-2xl">{getMoodEmoji(entry.mood)}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium capitalize">{entry.mood}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(entry.date), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {entry.journal}
                </p>
                {entry.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {entry.tags.map(tag => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
