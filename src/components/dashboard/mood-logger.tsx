'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';

const moods = [
  { value: 'happy', label: '😊 Happy' },
  { value: 'calm', label: '😌 Calm' },
  { value: 'neutral', label: '😐 Neutral' },
  { value: 'anxious', label: '😟 Anxious' },
  { value: 'sad', label: '😢 Sad' },
] as const;

const moodLoggerSchema = z.object({
  mood: z.enum(['happy', 'calm', 'neutral', 'anxious', 'sad']),
  rating: z.array(z.number().min(1).max(10)).length(1),
  tags: z.string().optional(),
  journal: z.string().optional(),
});

type MoodLoggerFormValues = z.infer<typeof moodLoggerSchema>;

export function MoodLogger() {
  const { toast } = useToast();
  const form = useForm<MoodLoggerFormValues>({
    resolver: zodResolver(moodLoggerSchema),
    defaultValues: {
      mood: 'neutral',
      rating: [5],
    },
  });

  function onSubmit(data: MoodLoggerFormValues) {
    toast({
      title: 'Entry Logged!',
      description: 'Your mood has been successfully recorded.',
    });
    console.log(data);
    form.reset();
  }

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>How are you feeling today?</CardTitle>
            <CardDescription>
              Log your current mood, write a reflection, and add some tags.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="mood"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Select your mood</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-wrap gap-4"
                    >
                      {moods.map(mood => (
                        <FormItem
                          key={mood.value}
                          className="flex items-center space-x-2 space-y-0"
                        >
                          <FormControl>
                            <RadioGroupItem
                              value={mood.value}
                              id={mood.value}
                              className="sr-only"
                            />
                          </FormControl>
                          <Label
                            htmlFor={mood.value}
                            className="cursor-pointer rounded-full border px-4 py-2 transition-colors hover:bg-accent hover:text-accent-foreground data-[state=checked]:border-primary data-[state=checked]:bg-primary/10"
                            data-state={
                              field.value === mood.value ? 'checked' : 'unchecked'
                            }
                          >
                            {mood.label}
                          </Label>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rate your mood (1-10)</FormLabel>
                  <div className="flex items-center gap-4">
                    <FormControl>
                      <Slider
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                        max={10}
                        min={1}
                        step={1}
                      />
                    </FormControl>
                    <span className="w-10 text-center font-bold text-primary">
                      {field.value}
                    </span>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="journal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Journal Entry</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Write about your day, your thoughts, or anything on your mind..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tags</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. #project_deadline, #good_news"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit">Log Entry</Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
