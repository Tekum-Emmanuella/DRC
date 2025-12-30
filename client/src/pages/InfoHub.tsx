import { Layout } from "@/components/Layout";
import { useCivicContent } from "@/hooks/use-civic";
import { useReports, useCreateReport } from "@/hooks/use-reports";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertReportSchema } from "@shared/schema";
import { AlertTriangle, FileText, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

export default function InfoHub() {
  const { data: civicData, isLoading: isCivicLoading } = useCivicContent();
  const { data: reportsData } = useReports();
  const { user } = useAuth();
  
  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Info Hub</h1>
        <p className="text-muted-foreground">Verified information and citizen reporting center.</p>
      </div>

      <Tabs defaultValue="civic" className="space-y-8">
        <TabsList className="bg-muted p-1 rounded-xl">
          <TabsTrigger value="civic" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Civic Guide</TabsTrigger>
          <TabsTrigger value="health-info" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Health Info</TabsTrigger>
          <TabsTrigger value="reports" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Community Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="civic" className="space-y-6">
          {isCivicLoading ? (
            <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {civicData?.filter(c => c.category === 'civic').map((item) => (
                <Card key={item.id} className="card-hover">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                      {item.verified && <CheckCircle className="h-5 w-5 text-primary" />}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">{item.content}</p>
                    <Button variant="link" className="px-0 mt-4 text-primary">Read Guide →</Button>
                  </CardContent>
                </Card>
              ))}
              {(!civicData || civicData.length === 0) && (
                 <div className="col-span-full text-center py-12 text-muted-foreground">
                   No civic guides available at the moment.
                 </div>
              )}
            </div>
          )}
        </TabsContent>

        <TabsContent value="health-info" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             {civicData?.filter(c => c.category === 'health').map((item) => (
                <Card key={item.id} className="card-hover border-red-100">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                      <HeartIcon className="h-5 w-5 text-red-500" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">{item.content}</p>
                    <Button variant="link" className="px-0 mt-4 text-red-600">Read More →</Button>
                  </CardContent>
                </Card>
              ))}
              {(!civicData || !civicData.some(c => c.category === 'health')) && (
                 <div className="col-span-full text-center py-12 text-muted-foreground">
                   No health advisories at the moment.
                 </div>
              )}
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="flex justify-between items-center bg-gray-50 p-6 rounded-2xl border mb-8">
            <div>
              <h3 className="text-lg font-bold">See Something? Say Something.</h3>
              <p className="text-sm text-muted-foreground">Report corruption, infrastructure failures, or local crises.</p>
            </div>
            <ReportDialog disabled={!user} />
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Recent Community Reports</h3>
            {reportsData?.map((report) => (
              <div key={report.id} className="flex gap-4 p-4 rounded-xl bg-white border shadow-sm">
                <div className={`mt-1 p-2 rounded-lg ${
                  report.type === 'corruption' ? 'bg-red-100 text-red-600' : 
                  report.type === 'infrastructure' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium capitalize">{report.type} Alert</h4>
                  <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                  <div className="flex gap-4 mt-2 text-xs text-gray-400">
                    <span>📍 {report.location}</span>
                    <span className="capitalize">Status: {report.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </Layout>
  );
}

function HeartIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}


function ReportDialog({ disabled }: { disabled: boolean }) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const createReport = useCreateReport();
  
  const form = useForm({
    resolver: zodResolver(insertReportSchema),
    defaultValues: {
      type: "infrastructure" as const,
      description: "",
      location: "",
    },
  });

  const onSubmit = (data: any) => {
    createReport.mutate(data, {
      onSuccess: () => {
        toast({ title: "Report Submitted", description: "Thank you for being an active citizen." });
        setOpen(false);
        form.reset();
      },
      onError: (err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="btn-primary" disabled={disabled}>
          {disabled ? "Login to Report" : "Submit Report"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Submit a Report</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="infrastructure">Infrastructure</SelectItem>
                      <SelectItem value="corruption">Corruption</SelectItem>
                      <SelectItem value="crisis">Crisis</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="City, Neighborhood" {...field} />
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
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe what happened..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={createReport.isPending}>
              {createReport.isPending ? "Submitting..." : "Submit Report"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
