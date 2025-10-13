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
import { mockPickups, mockComplaints } from '@/lib/mock-data';
import { format } from 'date-fns';
import { CheckCircle2, AlertCircle, Clock, Wrench } from 'lucide-react';

export default function HistoryPage() {
  const historyItems = [
    ...mockPickups.map(p => ({ ...p, type: 'collection' })),
    ...mockComplaints.map(c => ({ ...c, type: 'complaint' }))
  ].sort((a,b) => (b.pickupDate?.getTime() || b.createdAt.getTime()) - (a.pickupDate?.getTime() || a.createdAt.getTime()));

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
            {historyItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{format(item.pickupDate || item.createdAt, 'PP')}</TableCell>
                {item.type === 'collection' && (
                    <>
                        <TableCell>Waste Collection</TableCell>
                        <TableCell>
                            {item.wasteTypes.join(', ')} ({item.quantityEstimate})
                        </TableCell>
                        <TableCell className="text-right">
                            <Badge variant={item.status === 'completed' ? 'default' : 'outline'}>
                                {item.status === 'completed' ? <CheckCircle2 className="mr-1 h-3 w-3" /> : <Clock className="mr-1 h-3 w-3" />}
                                {item.status}
                            </Badge>
                        </TableCell>
                    </>
                )}
                 {item.type === 'complaint' && (
                    <>
                        <TableCell>Complaint</TableCell>
                        <TableCell>{item.complaintType || item.type}</TableCell>
                        <TableCell className="text-right">
                            <Badge 
                                variant={
                                    item.status === 'Resolved' ? 'default'
                                    : item.status === 'In Progress' ? 'secondary'
                                    : 'destructive'
                                }
                            >
                                {item.status === 'Resolved' && <CheckCircle2 className="mr-1 h-3 w-3" />}
                                {item.status === 'In Progress' && <Wrench className="mr-1 h-3 w-3" />}
                                {item.status === 'Pending' && <Clock className="mr-1 h-3 w-3" />}
                                {item.status}
                            </Badge>
                        </TableCell>
                    </>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
