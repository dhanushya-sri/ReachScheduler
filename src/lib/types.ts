export type User = {
  name: string;
  email: string;
  avatar: string;
};

export type ScheduledEmail = {
  id: string;
  email: string;
  subject: string;
  scheduledAt: Date;
  status: 'scheduled';
};

export type SentEmail = {
  id: string;
  email: string;
  subject: string;
  sentAt: Date;
  status: 'sent' | 'failed';
};
