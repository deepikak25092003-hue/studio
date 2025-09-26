'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { mockAcademicEvents, mockMoodEntries } from '@/lib/data';
import type { MoodEntry, AcademicEvent } from '@/lib/types';
import { getMoodEmoji } from '@/lib/utils';
import { isSameDay, format } from 'date-fns';
import { Badge } from '../ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';
import { AddEventForm } from './add-event-form';

export function CalendarView() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isAddEventOpen, setAddEventOpen] = useState(false);

  const moodModifiers = mockMoodEntries.reduce(
    (acc, entry) => {
      acc[entry.mood] = [
        ...(acc[entry.mood] || []),
        new Date(entry.date),
      ];
      return acc;
    },
    {} as Record<MoodEntry['mood'], Date[]>
  );

  const eventModifiers = mockAcademicEvents.reduce(
    (acc, event) => {
      acc[event.type] = [...(acc[event.type] || []), event.date];
      return acc;
    },
    {} as Record<AcademicEvent['type'], Date[]>
  );

  const modifiers = { ...moodModifiers, ...eventModifiers };
  const modifierStyles = {
    happy: { content: '😊' },
    calm: { content: '😌' },
    neutral: { content: '😐' },
    anxious: { content: '😟' },
    sad: { content: '😢' },
    exam: {
      textDecoration: 'underline',
      textDecorationColor: 'hsl(var(--destructive))',
    },
    'due-date': {
      textDecoration: 'underline',
      textDecorationColor: 'hsl(var(--primary))',
    },
    'study-session': {
      textDecoration: 'underline',
      textDecorationColor: 'hsl(var(--accent))',
    },
  };

  const selectedDayEntry = date
    ? mockMoodEntries.find(entry => isSameDay(new Date(entry.date), date))
    : undefined;
  const selectedDayEvents = date
    ? mockAcademicEvents.filter(event => isSameDay(event.date, date))
    : undefined;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <Card className="md:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Calendar</CardTitle>
          <Dialog open={isAddEventOpen} onOpenChange={setAddEventOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="-ml-1 mr-2 h-4 w-4" />
                Add Event
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Academic Event</DialogTitle>
              </DialogHeader>
              <AddEventForm onFinished={() => setAddEventOpen(false)} />
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="p-0"
            modifiers={modifiers}
            //@ts-ignore
            modifierStyles={modifierStyles}
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>
            {date ? format(date, 'MMMM d, yyyy') : 'Select a day'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {selectedDayEntry ? (
            <div>
              <h3 className="font-semibold">Mood Log</h3>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-2xl">
                  {getMoodEmoji(selectedDayEntry.mood)}
                </span>
                <div>
                  <p className="capitalize">{selectedDayEntry.mood}</p>
                  <p className="text-sm text-muted-foreground">
                    Rating: {selectedDayEntry.rating}/10
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No mood logged.</p>
          )}

          <div>
            <h3 className="font-semibold">Events</h3>
            <div className="mt-2 space-y-2">
              {selectedDayEvents && selectedDayEvents.length > 0 ? (
                selectedDayEvents.map(event => (
                  <div key={event.id} className="flex items-center">
                    <Badge
                      variant={
                        event.type === 'exam'
                          ? 'destructive'
                          : event.type === 'due-date'
                          ? 'default'
                          : 'secondary'
                      }
                    >
                      {event.title}
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  No events scheduled.
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
