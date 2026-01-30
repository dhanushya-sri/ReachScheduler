'use client';

import { useEffect, useState } from 'react';
import { mockSentEmails } from '@/lib/data';
import type { SentEmail } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Inbox, Send } from 'lucide-react';

export function SentEmailsTable() {
  const [emails, setEmails] = useState<SentEmail[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setEmails(mockSentEmails);
      setIsLoading(false);
    }, 2000);
  }, []);

  const formatDateTime = (date: Date) => {
    return date.toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Send className="w-5 h-5" />
          Sent Emails
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4">
                <Skeleton className="h-10 w-1/4" />
                <Skeleton className="h-10 w-2/4" />
                <Skeleton className="h-10 w-1/4" />
              </div>
            ))}
          </div>
        ) : emails.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground py-12">
            <Inbox className="w-16 h-16 mb-4" />
            <h3 className="text-lg font-semibold">No Emails Sent Yet</h3>
            <p className="text-sm">Emails that have been sent will appear here.</p>
          </div>
        ) : (
          <div className="border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Sent Time</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {emails.map((email) => (
                  <TableRow key={email.id}>
                    <TableCell className="font-medium">{email.email}</TableCell>
                    <TableCell>{email.subject}</TableCell>
                    <TableCell>{formatDateTime(email.sentAt)}</TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={email.status === 'sent' ? 'default' : 'destructive'}
                        className="capitalize bg-opacity-20 border-opacity-30 text-primary-foreground"
                        style={
                          email.status === 'sent'
                            ? {
                                backgroundColor: 'hsl(var(--primary) / 0.1)',
                                color: 'hsl(var(--primary))',
                                borderColor: 'hsl(var(--primary) / 0.2)',
                              }
                            : {
                                backgroundColor: 'hsl(var(--destructive) / 0.1)',
                                color: 'hsl(var(--destructive))',
                                borderColor: 'hsl(var(--destructive) / 0.2)',
                              }
                        }
                      >
                        {email.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
