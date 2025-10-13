'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Loader2, UploadCloud, Bot } from 'lucide-react';

import type { WasteType } from '@/lib/types';
import { WasteIcon } from '@/components/waste-icon';
import { MapPlaceholder } from '@/components/map-placeholder';
import { useToast } from '@/hooks/use-toast';
import { estimateWasteWeightFromPhoto } from '@/ai/flows/estimate-waste-weight-from-photo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const wasteTypes: WasteType[] = ['Paper', 'Plastic', 'Glass', 'E-waste', 'Organic', 'Metal'];

const formSchema = z.object({
  wasteTypes: z.array(z.string()).min(1, 'Please select at least one waste type.'),
  quantity: z.string().min(1, 'Please estimate the quantity.'),
  photo: z.any().optional(),
  date: z.date({ required_error: 'A pickup date is required.' }),
  timeSlot: z.string().min(1, 'Please select a time slot.'),
  address: z.string().min(10, 'Please enter a valid address.'),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const steps = [
  { id: '01', name: 'Waste Details', fields: ['wasteTypes', 'quantity', 'photo'] },
  { id: '02', name: 'Date & Time', fields: ['date', 'timeSlot'] },
  { id: '03', name: 'Address & Confirm', fields: ['address', 'notes'] },
];

export function SchedulePickupForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [estimatedWeight, setEstimatedWeight] = useState<number | null>(null);
  const [isEstimating, setIsEstimating] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      wasteTypes: [],
      quantity: '',
      address: '123 Green St, Eco City, 12345',
      timeSlot: '',
    },
  });

  async function handleNext() {
    const fields = steps[currentStep].fields;
    const output = await form.trigger(fields as any, { shouldFocus: true });
    if (!output) return;
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  }

  function handlePrev() {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }

  async function onSubmit(data: FormValues) {
    console.log('Pickup scheduled:', data);
    toast({
      title: 'Pickup Scheduled!',
      description: 'Your waste pickup has been successfully scheduled. We will notify you when a collector accepts it.',
    });
    router.push('/dashboard');
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        form.setValue('photo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEstimateWeight = async () => {
    const photoDataUri = form.getValues('photo');
    const selectedWasteTypes = form.getValues('wasteTypes');

    if (!photoDataUri || selectedWasteTypes.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please upload a photo and select a primary waste type to estimate weight.',
      });
      return;
    }

    setIsEstimating(true);
    setEstimatedWeight(null);
    try {
      const result = await estimateWasteWeightFromPhoto({
        photoDataUri,
        wasteType: selectedWasteTypes.join(', '),
      });
      setEstimatedWeight(result.estimatedWeightKg);
      toast({
        title: 'AI Estimation Complete',
        description: `Estimated weight: ${result.estimatedWeightKg} kg (Confidence: ${(result.confidence * 100).toFixed(0)}%)`,
      });
    } catch (error) {
      console.error('AI estimation failed:', error);
      toast({
        variant: 'destructive',
        title: 'AI Estimation Failed',
        description: 'Could not estimate weight. Please try again.',
      });
    } finally {
      setIsEstimating(false);
    }
  };

  const wastePhotoPlaceholder = PlaceHolderImages.find(p => p.id === 'waste-photo-1');

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Step {currentStep + 1}: {steps[currentStep].name}</CardTitle>
          <span className="text-sm text-muted-foreground">Step {currentStep + 1} of {steps.length}</span>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="wasteTypes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Waste Types</FormLabel>
                          <FormControl>
                            <ToggleGroup
                              type="multiple"
                              variant="outline"
                              className="flex-wrap justify-start"
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              {wasteTypes.map((type) => (
                                <ToggleGroupItem key={type} value={type} className="flex gap-2">
                                  <WasteIcon type={type} className="h-4 w-4" /> {type}
                                </ToggleGroupItem>
                              ))}
                            </ToggleGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="quantity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Estimated Quantity</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 2 medium bags, 1 box" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormItem>
                      <FormLabel>Optional Photo</FormLabel>
                      <FormControl>
                        <div className="flex items-center justify-center w-full">
                          <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted">
                            {photoPreview ? (
                              <Image src={photoPreview} alt="Preview" width={250} height={250} className="object-contain h-full" />
                            ) : (
                              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-muted-foreground">PNG, JPG (MAX. 800x400px)</p>
                              </div>
                            )}
                            <Input id="dropzone-file" type="file" className="hidden" onChange={handlePhotoChange} accept="image/png, image/jpeg"/>
                          </label>
                        </div>
                      </FormControl>
                      <FormMessage />
                      {photoPreview && (
                        <div className="mt-2 flex flex-col items-center gap-2">
                          <Button type="button" onClick={handleEstimateWeight} disabled={isEstimating}>
                            {isEstimating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                            Estimate Weight with AI
                          </Button>
                          {estimatedWeight !== null && (
                            <p className="text-sm font-medium">AI Estimated Weight: {estimatedWeight.toFixed(2)} kg</p>
                          )}
                        </div>
                      )}
                    </FormItem>
                  </div>
                )}
                {currentStep === 1 && (
                  <div className="space-y-6 md:flex md:space-y-0 md:gap-6">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Pickup Date</FormLabel>
                          <FormControl>
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                              initialFocus
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="timeSlot"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>Available Time Slots</FormLabel>
                          <FormControl>
                            <ToggleGroup
                              type="single"
                              variant="outline"
                              className="grid grid-cols-2 gap-2"
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <ToggleGroupItem value="09:00-12:00">9am - 12pm</ToggleGroupItem>
                              <ToggleGroupItem value="12:00-15:00">12pm - 3pm</ToggleGroupItem>
                              <ToggleGroupItem value="15:00-18:00">3pm - 6pm</ToggleGroupItem>
                              <ToggleGroupItem value="18:00-21:00">6pm - 9pm</ToggleGroupItem>
                            </ToggleGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pickup Address</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Confirm your pickup location" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="h-48 w-full rounded-lg overflow-hidden">
                       <MapPlaceholder />
                    </div>
                     <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Notes</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., Leave by the side gate." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </form>
        </Form>
      </CardContent>
      <CardFooter>
        <div className="flex justify-between w-full">
          <Button variant="outline" onClick={handlePrev} disabled={currentStep === 0}>
            Previous
          </Button>
          {currentStep === steps.length - 1 ? (
            <Button onClick={form.handleSubmit(onSubmit)}>Confirm Pickup</Button>
          ) : (
            <Button onClick={handleNext}>Next</Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
