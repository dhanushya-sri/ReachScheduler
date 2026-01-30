'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, FileUp, Loader2, PlusCircle, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  subject: z.string().min(1, 'Subject is required.'),
  body: z.string().min(1, 'Email body is required.'),
  leadsFile: z.any().refine((file) => file, 'Leads file is required.'),
  startTime: z.date({
    required_error: 'A start date and time is required.',
  }),
  delay: z.coerce.number().min(1, 'Delay must be at least 1 second.'),
  hourlyLimit: z.coerce.number().min(1, 'Hourly limit must be at least 1.'),
});

type FormValues = z.infer<typeof formSchema>;

export function ComposeEmailDialog() {
  const [open, setOpen] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);
  const [fileName, setFileName] = useState('');
  const [leadCount, setLeadCount] = useState(0);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: '',
      body: '',
      delay: 2,
      hourlyLimit: 100,
      startTime: new Date(),
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('leadsFile', file);
      setFileName(file.name);
      // Mock CSV parsing and counting emails
      setLeadCount(Math.floor(Math.random() * (500 - 50 + 1)) + 50);
    }
  };

  async function onSubmit(values: FormValues) {
    setIsScheduling(true);
    console.log('Scheduling email campaign with values:', values);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsScheduling(false);
    setOpen(false);
    form.reset();
    setFileName('');
    setLeadCount(0);
    
    toast({
      title: 'Campaign Scheduled!',
      description: `Your email campaign "${values.subject}" is now scheduled.`,
      action: (
        <div className="p-2 bg-green-500 rounded-full">
            <Send className="h-5 w-5 text-white" />
        </div>
      ),
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Compose New Email
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Compose New Email Campaign</DialogTitle>
          <DialogDescription>
            Fill in the details below to schedule a new email campaign.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                      <Input placeholder="Your amazing subject line" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="body"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Body</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Hi {{firstName}}, let's connect..."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="leadsFile"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Email Leads</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          id="leadsFile"
                          type="file"
                          accept=".csv,.txt"
                          className="hidden"
                          onChange={handleFileChange}
                        />
                        <Label
                          htmlFor="leadsFile"
                          className="border border-dashed rounded-lg p-6 text-center w-full cursor-pointer hover:bg-accent/50 transition-colors"
                        >
                          <FileUp className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                          {fileName ? (
                             <span className="text-primary font-medium">{fileName} ({leadCount} leads)</span>
                          ) : (
                            <span className="text-muted-foreground">Click to upload a CSV/text file</span>
                          )}
                        </Label>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="startTime"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Start Time</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? format(field.value, 'PPP p') : <span>Pick a date</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                          initialFocus
                        />
                        <div className="p-3 border-t border-border">
                          <Input
                            type="time"
                            defaultValue={format(field.value || new Date(), 'HH:mm')}
                            onChange={(e) => {
                                const [hours, minutes] = e.target.value.split(':');
                                const newDate = new Date(field.value);
                                newDate.setHours(parseInt(hours), parseInt(minutes));
                                field.onChange(newDate);
                            }}
                          />
                        </div>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="delay"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Delay (sec)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="hourlyLimit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hourly Limit</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

            </div>
            <DialogFooter>
              <Button type="submit" className="w-full sm:w-auto" disabled={isScheduling}>
                {isScheduling ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Scheduling...
                  </>
                ) : (
                  'Schedule Campaign'
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
