'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud } from 'lucide-react';

const complaintTypes = ['Missed Pickup', 'Bin Overflowing', 'Improper Collection', 'Other'] as const;

const formSchema = z.object({
  complaintType: z.enum(complaintTypes, {
    required_error: 'Please select a complaint type.',
  }),
  description: z.string().min(10, 'Please provide a detailed description.'),
  photo: z.any().optional(),
  address: z.string().min(1, 'Address is required.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function RegisterComplaintPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
      address: '123 Green St, Eco City, 12345',
    },
  });

  function onSubmit(data: FormValues) {
    console.log('Complaint submitted:', data);
    toast({
      title: 'Complaint Registered',
      description: 'Your issue has been submitted. You can track its status in the Service History.',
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

  return (
    <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold font-headline">Register a Complaint</h1>
            <p className="text-muted-foreground">
                Report an issue with waste collection services in your area.
            </p>
        </div>
        <Card>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="pt-6 grid gap-6">
                        <FormField
                            control={form.control}
                            name="complaintType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Type of Issue</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a complaint type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {complaintTypes.map(type => (
                                                <SelectItem key={type} value={type}>{type}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="address"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Location / Address</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Detailed Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Describe the issue in detail..." {...field} rows={4} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormItem>
                            <FormLabel>Attach a Photo (Optional)</FormLabel>
                            <FormControl>
                                <div className="flex items-center justify-center w-full">
                                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted">
                                        {photoPreview ? (
                                            <Image src={photoPreview} alt="Preview" width={200} height={200} className="object-contain h-full py-2" />
                                        ) : (
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                <p className="text-xs text-muted-foreground">PNG or JPG</p>
                                            </div>
                                        )}
                                        <Input id="dropzone-file" type="file" className="hidden" onChange={handlePhotoChange} accept="image/png, image/jpeg"/>
                                    </label>
                                </div>
                            </FormControl>
                        </FormItem>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full">Submit Complaint</Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    </div>
  );
}