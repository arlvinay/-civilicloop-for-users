import { MapPlaceholder } from "@/components/map-placeholder"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockVehicle } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Truck, Navigation, Clock } from "lucide-react"

export default function TrackVehiclePage() {
    return (
        <div className="h-full flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold md:text-2xl font-headline">Live Vehicle Tracking</h1>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-grow">
                <div className="lg:col-span-2 h-[400px] lg:h-full">
                    <MapPlaceholder />
                </div>
                <div className="lg:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>Vehicle Details</CardTitle>
                            <CardDescription>Information about the vehicle on your route.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Plate No.</span>
                                <span className="font-medium">{mockVehicle.plateNumber}</span>
                            </div>
                             <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Driver</span>
                                <span className="font-medium">{mockVehicle.driverName}</span>
                            </div>
                             <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Status</span>
                                <Badge>
                                    <Truck className="mr-2 h-4 w-4"/>
                                    {mockVehicle.status}
                                </Badge>
                            </div>
                            <div className="border-t pt-4">
                                <p className="flex items-center text-sm">
                                    <Navigation className="mr-2 h-4 w-4 text-primary" />
                                    Currently at: Main Street & 4th Ave
                                </p>
                                <p className="flex items-center text-sm mt-2">
                                    <Clock className="mr-2 h-4 w-4 text-primary" />
                                    Estimated time to you: 7 mins
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
