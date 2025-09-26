'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Button } from '../ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { CheckCircle, ShieldAlert, TrendingUp } from 'lucide-react';

const questions = [
  {
    id: 'q1',
    text: 'How often have you felt tired or drained of energy?',
  },
  {
    id: 'q2',
    text: 'How often have you felt mentally distant from your job, or cynical about it?',
  },
  {
    id: 'q3',
    text: 'How often have you felt you are not effective in your work?',
  },
  {
    id: 'q4',
    text: 'How often do you struggle to disconnect from work during your personal time?',
  },
  {
    id: 'q5',
    text: 'How often have you felt overwhelmed by your workload?',
  },
];

const options = [
  { value: 0, label: 'Never' },
  { value: 1, label: 'Rarely' },
  { value: 2, label: 'Sometimes' },
  { value: 3, label: 'Often' },
  { value: 4, label: 'Always' },
];

const formSchema = {
  q1: '0',
  q2: '0',
  q3: '0',
  q4: '0',
  q5: '0',
};

export function BurnoutForm() {
  const form = useForm({ defaultValues: formSchema });
  const [result, setResult] = useState<{
    score: number;
    level: 'low' | 'medium' | 'high';
  } | null>(null);

  function onSubmit(data: typeof formSchema) {
    const score = Object.values(data).reduce(
      (acc, val) => acc + parseInt(val),
      0
    );
    let level: 'low' | 'medium' | 'high' = 'low';
    if (score > 7 && score <= 14) {
      level = 'medium';
    } else if (score > 14) {
      level = 'high';
    }
    setResult({ score, level });
  }

  const getResultContent = () => {
    if (!result) return null;

    if (result.level === 'low') {
      return (
        <Alert variant="default" className="border-green-500/50 bg-green-500/10">
          <CheckCircle className="h-4 w-4 text-green-500" />
          <AlertTitle className="text-green-700 dark:text-green-400">Low Risk of Burnout</AlertTitle>
          <AlertDescription className="text-green-700 dark:text-green-400">
            Your responses suggest a healthy work-life balance. Continue practicing self-care and setting boundaries.
          </AlertDescription>
        </Alert>
      );
    }
    if (result.level === 'medium') {
      return (
        <Alert variant="default" className="border-yellow-500/50 bg-yellow-500/10">
          <ShieldAlert className="h-4 w-4 text-yellow-500" />
          <AlertTitle className="text-yellow-700 dark:text-yellow-400">Medium Risk of Burnout</AlertTitle>
          <AlertDescription className="text-yellow-700 dark:text-yellow-400">
            You may be experiencing some symptoms of burnout. Consider incorporating more breaks, mindfulness exercises, and hobbies into your routine.
          </AlertDescription>
        </Alert>
      );
    }
    return (
      <Alert variant="destructive">
        <TrendingUp className="h-4 w-4" />
        <AlertTitle>High Risk of Burnout</AlertTitle>
        <AlertDescription>
          Your responses indicate a high risk of burnout. It's important to prioritize your well-being. Consider speaking with a manager, mentor, or mental health professional.
        </AlertDescription>
      </Alert>
    );
  };

  if (result) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Result</CardTitle>
          <CardDescription>Your burnout risk score is {result.score} out of 20.</CardDescription>
        </CardHeader>
        <CardContent>{getResultContent()}</CardContent>
        <CardFooter>
          <Button onClick={() => setResult(null)}>Take Again</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>Burnout Questionnaire</CardTitle>
            <CardDescription>
              This is a simple tool and not a medical diagnosis.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {questions.map((q, index) => (
              <FormField
                key={q.id}
                control={form.control}
                name={`q${index + 1}` as keyof typeof formSchema}
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>{q.text}</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        {options.map(opt => (
                          <FormItem
                            key={opt.value}
                            className="flex items-center space-x-3 space-y-0"
                          >
                            <FormControl>
                              <RadioGroupItem value={String(opt.value)} />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {opt.label}
                            </FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
          </CardContent>
          <CardFooter>
            <Button type="submit">Get My Result</Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
