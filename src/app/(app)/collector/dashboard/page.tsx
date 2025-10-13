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

export default function CollectorDashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Feature Not Implemented</CardTitle>
          <CardDescription>
            This section is intended for the Collector/Driver mobile app, which is a separate part of the SmartWasteOS platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            The admin and collector interfaces will be built in subsequent steps. For now, the focus is on the citizen-facing application.
          </p>
          <Button asChild className="mt-6">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back to Citizen Dashboard
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
