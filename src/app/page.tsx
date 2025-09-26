import { MoodLogger } from '@/components/dashboard/mood-logger';
import { PersonalizedInsight } from '@/components/dashboard/personalized-insight';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { StreakTracker } from '@/components/dashboard/streak-tracker';
import { Separator } from '@/components/ui/separator';

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="col-span-1 flex flex-col gap-6 lg:col-span-2">
        <MoodLogger />
        <Separator />
        <RecentActivity />
      </div>
      <div className="col-span-1 flex flex-col gap-6">
        <PersonalizedInsight />
        <StreakTracker />
      </div>
    </div>
  );
}
