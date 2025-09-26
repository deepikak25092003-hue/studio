import { mockAchievements } from '@/lib/data';
import { AchievementBadge } from '@/components/gamification/achievement-badge';

export default function AchievementsPage() {
  return (
    <div>
      <div className="mb-6 space-y-1">
        <h2 className="text-2xl font-bold tracking-tight">Achievements</h2>
        <p className="text-muted-foreground">
          Track your progress and unlock badges for your mindfulness journey.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {mockAchievements.map(achievement => (
          <AchievementBadge key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </div>
  );
}
