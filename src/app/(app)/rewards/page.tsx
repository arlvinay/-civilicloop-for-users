import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { mockRewards, mockUser } from '@/lib/mock-data';
import { Award } from 'lucide-react';

export default function RewardsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-headline">Rewards Program</h1>
        <p className="text-muted-foreground">
          Redeem your points for exciting rewards and contribute more to our planet.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Your Points Balance</CardTitle>
            <CardDescription>Keep up the great work!</CardDescription>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <Award className="h-8 w-8" />
            <span className="text-3xl font-bold">{mockUser.points}</span>
          </div>
        </CardHeader>
      </Card>

      <div>
        <h2 className="text-xl font-semibold mb-4 font-headline">Redeem Rewards</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockRewards.map((reward) => (
            <Card key={reward.id} className="flex flex-col">
              <CardHeader className="p-0">
                <div className="relative aspect-video">
                  <Image
                    src={reward.imageUrl}
                    alt={reward.title}
                    data-ai-hint={reward.imageHint}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-4">
                <h3 className="font-semibold text-lg">{reward.title}</h3>
                <p className="text-sm text-muted-foreground">{reward.description}</p>
              </CardContent>
              <CardFooter className="p-4 flex justify-between items-center">
                <div className="font-bold text-primary">{reward.pointsRequired} points</div>
                <Button disabled={(mockUser.points || 0) < reward.pointsRequired}>Redeem</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
