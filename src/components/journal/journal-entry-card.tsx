import type { MoodEntry } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getMoodEmoji } from '@/lib/utils';
import { format } from 'date-fns';

interface JournalEntryCardProps {
  entry: MoodEntry;
}

export function JournalEntryCard({ entry }: JournalEntryCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">{getMoodEmoji(entry.mood)}</span>
              <span className="capitalize">{entry.mood}</span>
            </CardTitle>
            <CardDescription>
              {format(new Date(entry.date), 'EEEE, MMMM d, yyyy')}
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-muted-foreground">Rating</div>
            <div className="text-2xl font-bold text-primary">{entry.rating}/10</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap text-foreground">{entry.journal}</p>
        {entry.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
            {entry.tags.map(tag => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
