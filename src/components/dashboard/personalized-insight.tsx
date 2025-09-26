import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';
import { personalizedAIInsights } from '@/ai/flows/personalized-ai-insights';
import { mockMoodEntries } from '@/lib/data';
import { Skeleton } from '../ui/skeleton';
import { Suspense } from 'react';

async function InsightContent() {
  try {
    const moodDataString = JSON.stringify(mockMoodEntries.slice(0, 10));
    const result = await personalizedAIInsights({ moodData: moodDataString });
    return (
      <p className="text-sm text-foreground">{result.insights}</p>
    );
  } catch (error) {
    console.error("Failed to get personalized insight:", error);
    return (
      <p className="text-sm text-destructive">
        Could not load insight at this time.
      </p>
    );
  }
}

function InsightSkeleton() {
    return (
        <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
        </div>
    )
}

export async function PersonalizedInsight() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Lightbulb className="h-6 w-6 text-primary" />
          </div>
          <div className='flex-1'>
            <CardTitle>AI Insight</CardTitle>
            <CardDescription>A tip for your day</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Suspense fallback={<InsightSkeleton />}>
            <InsightContent />
        </Suspense>
      </CardContent>
    </Card>
  );
}
