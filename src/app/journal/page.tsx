import { JournalEntryCard } from '@/components/journal/journal-entry-card';
import { mockMoodEntries } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function JournalPage() {
  const entriesWithJournals = mockMoodEntries.filter(entry => entry.journal);

  return (
    <div className="space-y-6">
      {entriesWithJournals.length > 0 ? (
        entriesWithJournals.map(entry => (
          <JournalEntryCard key={entry.id} entry={entry} />
        ))
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No Journal Entries Yet</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              When you log your mood, add a journal entry to see it here.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
