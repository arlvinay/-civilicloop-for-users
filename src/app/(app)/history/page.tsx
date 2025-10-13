import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockPickups } from '@/lib/mock-data';
import { format } from 'date-fns';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';

export default function HistoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Service History</CardTitle>
        <CardDescription>A complete log of all your past collections and reported issues.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Service Type</TableHead>
              <TableHead>Details</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockPickups.sort((a,b) => b.pickupDate.getTime() - a.pickupDate.getTime()).map((pickup) => (
              <TableRow key={pickup.id}>
                <TableCell className="font-medium">{format(pickup.pickupDate, 'PP')}</TableCell>
                <TableCell>Waste Collection</TableCell>
                <TableCell>
                  {pickup.wasteTypes.join(', ')} ({pickup.quantityEstimate})
                </TableCell>
                <TableCell className="text-right">
                    <Badge variant={pickup.status === 'completed' ? 'default' : 'outline'}>
                        {pickup.status === 'completed' ? <CheckCircle2 className="mr-1 h-3 w-3" /> : <Clock className="mr-1 h-3 w-3" />}
                        {pickup.status}
                    </Badge>
                </TableCell>
              </TableRow>
            ))}
             <TableRow>
                <TableCell className="font-medium">{format(new Date(), 'PP')}</TableCell>
                <TableCell>Complaint Reported</TableCell>
                <TableCell>Missed Pickup</TableCell>
                <TableCell className="text-right">
                    <Badge variant="destructive">
                        <AlertCircle className="mr-1 h-3 w-3" />
                        In Progress
                    </Badge>
                </TableCell>
              </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
