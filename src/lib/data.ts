import type { ScheduledEmail, SentEmail } from './types';

export const mockScheduledEmails: ScheduledEmail[] = [
  {
    id: '1',
    email: 'john.doe@example.com',
    subject: 'Follow-up on our meeting',
    scheduledAt: new Date(new Date().getTime() + 2 * 60 * 60 * 1000), // 2 hours from now
    status: 'scheduled',
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    subject: 'Your weekly report is ready',
    scheduledAt: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), // tomorrow
    status: 'scheduled',
  },
  {
    id: '3',
    email: 'contact@acme.com',
    subject: 'Re: Project Proposal',
    scheduledAt: new Date(new Date().getTime() + 2 * 24 * 60 * 60 * 1000), // in 2 days
    status: 'scheduled',
  },
  {
    id: '4',
    email: 'test.user@example.dev',
    subject: 'API Key Expiration Notice',
    scheduledAt: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000), // in 5 days
    status: 'scheduled',
  },
];

export const mockSentEmails: SentEmail[] = [
  {
    id: 's1',
    email: 'lead1@example.com',
    subject: 'Introduction to ReachScheduler',
    sentAt: new Date(new Date().getTime() - 1 * 60 * 60 * 1000), // 1 hour ago
    status: 'sent',
  },
  {
    id: 's2',
    email: 'prospect2@example.com',
    subject: 'Special Offer Just For You',
    sentAt: new Date(new Date().getTime() - 5 * 60 * 60 * 1000), // 5 hours ago
    status: 'sent',
  },
  {
    id: 's3',
    email: 'invalid-email@fail.com',
    subject: 'Your Invoice',
    sentAt: new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000), // yesterday
    status: 'failed',
  },
    {
    id: 's4',
    email: 'partner@example.org',
    subject: 'Partnership Opportunity',
    sentAt: new Date(new Date().getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    status: 'sent',
  },
  {
    id: 's5',
    email: 'subscriber@example.net',
    subject: 'Your Monthly Newsletter',
    sentAt: new Date(new Date().getTime() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    status: 'sent',
  },
];
