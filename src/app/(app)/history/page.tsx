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
import { WasteIcon } from '@/components/waste-icon';
import { mockPickups } from '@/lib/mock-data';
import { format } from 'date-fns';

export default function HistoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pickup History</CardTitle>
        <CardDescription>A complete log of all your pickup requests.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pickup Date</TableHead>
              <TableHead>Waste Types</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Weight (kg)</TableHead>
              <TableHead className="text-right">Points Earned</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockPickups.sort((a,b) => b.pickupDate.getTime() - a.pickupDate.getTime()).map((pickup) => (
              <TableRow key={pickup.id}>
                <TableCell className="font-medium">{format(pickup.pickupDate, 'PP')}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {pickup.wasteTypes.map((type) => (
                      <WasteIcon key={type} type={type} className="h-5 w-5" />
                    ))}
                    <span className="md:hidden">
                        {pickup.wasteTypes.length} type{pickup.wasteTypes.length > 1 ? 's' : ''}
                    </span>
                    <span className="hidden md:inline">
                        {pickup.wasteTypes.join(', ')}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant={
                      pickup.status === 'completed' ? 'default' 
                      : pickup.status === 'accepted' ? 'secondary'
                      : pickup.status === 'cancelled' ? 'destructive'
                      : 'outline'
                    } 
                    className="capitalize"
                  >
                    {pickup.status.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell>{pickup.estimatedWeightKg || '-'}</TableCell>
                <TableCell className="text-right">{pickup.pointsEarned || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
