import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  facilityType: z.string().min(1, "Please select a facility type"),
  certificationLevel: z.string().min(1, "Please select a certification level"),
  addOnCertifications: z.array(z.string()).optional(),
  facilityName: z.string().min(1),
  address: z.string().min(1),
  city: z.string().min(1),
  state: z.string().min(1),
  zipCode: z.string().min(5),
  collisionCenterContactName: z.string().min(1),
  collisionCenterEmail: z.string().email(),
  collisionCenterPhone: z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/),
  collisionCenterInitials: z.string().min(1)
});

// ... US_STATES array here ...

const CollisionCenter: React.FC = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { addOnCertifications: [] }
  });

  const formatPhoneNumber = (value: string) => {
    const phone = value.replace(/\D/g, '');
    return phone.length === 10
      ? `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}`
      : value;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    form.setValue('collisionCenterPhone', formatted);
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('https://mbcollision.app.n8n.cloud/webhook-test/mbcc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          timestamp: new Date().toISOString(),
          source: 'Mercedes-Benz Collision Center Application'
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status} - ${errorText}`);
      }

      toast({
        title: "Application Submitted",
        description: "Your application has been submitted successfully. You will receive a confirmation email shortly."
      });
    } catch (error: any) {
      console.error('Error submitting application:', error);
      toast({
        title: "Submission Error",
        description: error.message || "There was an error submitting your application. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* form header & fields */}
      <div className="flex justify-center pt-6">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-mercedes-blue hover:bg-mercedes-blue-dark text-white px-8 py-3 text-lg"
          onClick={form.handleSubmit(onSubmit)}
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </Button>
      </div>
    </div>
  );
};

export default CollisionCenter;
