
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Bell, MapPin, MessageSquareWarning, Truck, Phone } from 'lucide-react';
import { mockComplaints, mockVehicle } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

function NotificationCard({ title, description, time, icon: Icon }: { title: string; description: string; time: string, icon: React.ElementType }) {
    return (
        <div className="flex items-start gap-4">
            <div className="bg-secondary p-2 rounded-md">
                 <Icon className="h-5 w-5 text-secondary-foreground" />
            </div>
            <div>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted-foreground">{description}</p>
            </div>
            <p className="text-xs text-muted-foreground ml-auto whitespace-nowrap">{time}</p>
        </div>
    )
}

export default function DashboardPage() {
    const latestComplaint = mockComplaints[0];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold md:text-2xl font-headline">Citizen Dashboard</h1>
                <Button asChild variant="outline">
                    <Link href="/register-complaint">
                        <MessageSquareWarning className="h-4 w-4 mr-2" />
                        Report an Issue
                    </Link>
                </Button>
            </div>

            <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Truck />
                        Next Collection Status
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">Truck is Nearby</p>
                    <p className="text-primary-foreground/80">Estimated Arrival: 5-10 minutes</p>
                </CardContent>
                <CardFooter>
                    <Button variant="secondary" asChild>
                        <Link href="/track-vehicle">
                            <MapPin className="mr-2 h-4 w-4" />
                            Track on Map
                        </Link>
                    </Button>
                </CardFooter>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Notifications</CardTitle>
                        <CardDescription>Updates about waste collection services.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                       <NotificationCard 
                            icon={Truck}
                            title="Collection Started"
                            description="Vehicle WO-54 has started its route."
                            time="8:02 AM"
                       />
                        <NotificationCard 
                            icon={Bell}
                            title="Service Update"
                            description="Collection may be delayed due to heavy traffic."
                            time="7:30 AM"
                       />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Your Recent Complaint</CardTitle>
                         <CardDescription>Status of your latest reported issue.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <div className='flex justify-between items-center'>
                                <p className="font-semibold">{latestComplaint.type}</p>
                                <Badge 
                                    variant={latestComplaint.status === 'Resolved' ? 'default' : 'destructive'} 
                                >
                                    {latestComplaint.status}
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">{latestComplaint.description}</p>
                            <p className="text-xs text-muted-foreground pt-2">
                                Reported on {format(latestComplaint.createdAt, 'PPP')}
                            </p>
                        </div>
                    </CardContent>
                     <CardFooter>
                        <Button variant="outline" className="w-full" asChild>
                            <Link href="/service-history">View All Complaints & History</Link>
                        </Button>
                    </CardFooter>
                </Card>
            </div>

            <Button
                asChild
                className="fixed bottom-6 left-6 h-16 w-16 rounded-full shadow-lg z-20 md:left-[calc(var(--sidebar-width-icon)+1.5rem)]"
                size="icon"
                >
                <Link href="tel:1-800-555-0123" aria-label="Call Helpline">
                    <Phone className="h-7 w-7" />
                </Link>
            </Button>
        </div>
    );
}
