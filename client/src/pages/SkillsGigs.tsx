import { Layout } from "@/components/Layout";
import { useJobs, useCreateJob } from "@/hooks/use-jobs";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertJobSchema } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Clock, Plus } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function SkillsGigs() {
  const { data: jobs, isLoading } = useJobs();
  const { user } = useAuth();
  const [filter, setFilter] = useState<string | undefined>(undefined);

  const filteredJobs = filter ? jobs?.filter(j => j.type === filter) : jobs;

  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Skills & Gigs</h1>
          <p className="text-muted-foreground">Find formal employment or quick gigs nearby.</p>
        </div>
        <PostJobDialog disabled={!user} />
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <Button 
          variant={filter === undefined ? "default" : "outline"} 
          onClick={() => setFilter(undefined)}
          className="rounded-full"
        >
          All
        </Button>
        <Button 
          variant={filter === "formal" ? "default" : "outline"} 
          onClick={() => setFilter("formal")}
          className="rounded-full"
        >
          Formal Jobs
        </Button>
        <Button 
          variant={filter === "gig" ? "default" : "outline"} 
          onClick={() => setFilter("gig")}
          className="rounded-full"
        >
          Quick Gigs
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3].map(i => <div key={i} className="h-48 bg-muted animate-pulse rounded-xl" />)}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs?.map((job) => (
            <Card key={job.id} className="card-hover flex flex-col h-full">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant={job.type === 'formal' ? "default" : "secondary"}>
                    {job.type === 'formal' ? 'Formal Job' : 'Quick Gig'}
                  </Badge>
                  <span className="text-sm text-green-600 font-bold">{job.budget}</span>
                </div>
                <CardTitle className="text-xl">{job.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-3">{job.description}</p>
              </CardContent>
              <CardFooter className="pt-4 border-t">
                <Button className="w-full" variant="outline">Apply Now</Button>
              </CardFooter>
            </Card>
          ))}
          {filteredJobs?.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground bg-muted/30 rounded-2xl border-dashed border-2">
              <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-20" />
              <h3 className="text-lg font-medium">No jobs found</h3>
              <p>Be the first to post an opportunity!</p>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
}

function PostJobDialog({ disabled }: { disabled: boolean }) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const createJob = useCreateJob();
  
  const form = useForm({
    resolver: zodResolver(insertJobSchema),
    defaultValues: {
      title: "",
      type: "gig" as const,
      description: "",
      budget: "",
    },
  });

  const onSubmit = (data: any) => {
    createJob.mutate(data, {
      onSuccess: () => {
        toast({ title: "Job Posted", description: "Your listing is now live." });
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
          <Plus className="mr-2 h-4 w-4" />
          Post Opportunity
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Post a Job or Gig</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Plumber needed" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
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
                        <SelectItem value="gig">Quick Gig</SelectItem>
                        <SelectItem value="formal">Formal Job</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Budget/Salary</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 5000 FCFA" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Details about the job..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={createJob.isPending}>
              {createJob.isPending ? "Posting..." : "Post Job"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
