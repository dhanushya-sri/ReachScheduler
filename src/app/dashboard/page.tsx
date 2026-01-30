import { ComposeEmailDialog } from "@/components/dashboard/compose-email-dialog";
import { ScheduledEmailsTable } from "@/components/dashboard/scheduled-emails-table";
import { SentEmailsTable } from "@/components/dashboard/sent-emails-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, Send } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Manage your email campaigns at a glance.</p>
        </div>
        <ComposeEmailDialog />
      </div>

      <Tabs defaultValue="scheduled" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:w-[400px]">
          <TabsTrigger value="scheduled">
            <Clock className="mr-2 h-4 w-4" />
            Scheduled
          </TabsTrigger>
          <TabsTrigger value="sent">
            <Send className="mr-2 h-4 w-4" />
            Sent
          </TabsTrigger>
        </TabsList>
        <TabsContent value="scheduled" className="mt-6">
          <ScheduledEmailsTable />
        </TabsContent>
        <TabsContent value="sent" className="mt-6">
          <SentEmailsTable />
        </TabsContent>
      </Tabs>
    </div>
  );
}
