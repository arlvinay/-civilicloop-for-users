'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { MapPin } from 'lucide-react';

const locations = {
  'Eco City': ['Green Valley', 'Sunset Park', 'Riverbend', 'Northshore'],
  'Metroville': ['Downtown', 'Uptown', 'Westside', 'Eastside'],
  'Springfield': ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 4'],
};

type City = keyof typeof locations;

export default function SelectLocationPage() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  const cities = Object.keys(locations) as City[];
  const areas = selectedCity ? locations[selectedCity] : [];

  const handleCityChange = (city: string) => {
    setSelectedCity(city as City);
    setSelectedArea(null);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="mx-auto grid w-[400px] gap-6">
        <div className="grid gap-2 text-center">
          <Logo />
          <h1 className="text-3xl font-bold mt-4 font-headline">Select Your Location</h1>
          <p className="text-balance text-muted-foreground">
            Choose your city and area to see relevant service information.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6" />
                Set Location
            </CardTitle>
            <CardDescription>This helps us tailor the experience for you.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="city">City</Label>
                <Select onValueChange={handleCityChange}>
                  <SelectTrigger id="city">
                    <SelectValue placeholder="Select your city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="area">Area</Label>
                <Select
                  onValueChange={setSelectedArea}
                  disabled={!selectedCity}
                  value={selectedArea || ''}
                >
                  <SelectTrigger id="area">
                    <SelectValue placeholder="Select your area" />
                  </SelectTrigger>
                  <SelectContent>
                    {areas.map((area) => (
                      <SelectItem key={area} value={area}>
                        {area}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={!selectedCity || !selectedArea}
                asChild
              >
                <Link href="/dashboard">Continue</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
