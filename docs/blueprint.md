# **App Name**: ReachScheduler

## Core Features:

- Email Scheduling API: Accepts email send requests with specified sending time via API endpoints.
- Email Storage: Store email requests and their scheduled times in a relational database (MySQL/PostgreSQL).
- BullMQ Integration: Schedule emails using BullMQ delayed jobs, managing them via Redis.
- Ethereal Email SMTP: Send emails using Ethereal Email's fake SMTP for testing purposes.
- Persistence Handling: Persist email scheduling data across server restarts, ensuring emails are sent at the correct time and are not duplicated.
- Concurrency and Rate Limiting: Implement worker concurrency and rate limiting to handle email sending volume and prevent provider throttling using BullMQ’s limiter options.
- Dashboard Interface: Provides a user-friendly interface for scheduling, viewing scheduled and sent emails, including Google login, loading and empty states

## Style Guidelines:

- Primary color: Deep blue (#2C3E50) for a professional and reliable feel.
- Background color: Light gray (#F4F4F8) to provide a clean, modern backdrop.
- Accent color: Teal (#3498DB) to highlight interactive elements and important information.
- Body and headline font: 'Inter', a grotesque-style sans-serif font for a modern, machined, objective, neutral look. 
- Code font: 'Source Code Pro' for displaying code snippets.
- Use clear and consistent icons from a library like FontAwesome or Material Icons.
- A clean, tabular layout for displaying scheduled and sent emails, adhering closely to the Figma design.
- Subtle loading animations to indicate processing and loading states.