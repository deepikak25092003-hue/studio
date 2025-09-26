import { CalendarView } from '@/components/calendar/calendar-view';

export default function CalendarPage() {
  return (
    <div>
      <div className="mb-6 space-y-1">
        <h2 className="text-2xl font-bold tracking-tight">Mood Calendar</h2>
        <p className="text-muted-foreground">
          Visualize your mood trends and important dates at a glance.
        </p>
      </div>
      <CalendarView />
    </div>
  );
}
