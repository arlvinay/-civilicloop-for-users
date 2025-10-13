import { SchedulePickupForm } from '@/components/schedule-pickup-form';

export default function SchedulePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-headline">Schedule a Pickup</h1>
        <p className="text-muted-foreground">
          Fill out the details below to arrange a waste collection.
        </p>
      </div>
      <SchedulePickupForm />
    </div>
  );
}
