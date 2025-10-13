import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function SchedulePage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Feature Not Implemented</CardTitle>
          <CardDescription>
            The scheduling feature from the previous app version is not part of the SmartWasteOS citizen app.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            In SmartWasteOS, routes are pre-assigned by administrators. Citizens track pickups instead of scheduling them.
          </p>
          <Button asChild className="mt-6">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back to Dashboard
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
