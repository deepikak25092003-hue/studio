import { BurnoutForm } from '@/components/burnout/burnout-form';

export default function BurnoutCheckPage() {
  return (
    <div>
      <div className="mb-6 space-y-1">
        <h2 className="text-2xl font-bold tracking-tight">Burnout Check</h2>
        <p className="text-muted-foreground">
          Answer a few questions to gauge your risk of burnout and get
          resources.
        </p>
      </div>
      <div className="mx-auto max-w-2xl">
        <BurnoutForm />
      </div>
    </div>
  );
}
