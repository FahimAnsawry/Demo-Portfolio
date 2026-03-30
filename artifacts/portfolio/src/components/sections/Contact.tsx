import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Mail, MapPin, Github, Linkedin, Twitter } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useSubmitContact } from "@/hooks/use-contact";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const submitContact = useSubmitContact();
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: ContactFormValues) {
    setSuccessMessage(null);
    setErrorMessage(null);
    submitContact.mutate(data, {
      onSuccess: () => {
        setSuccessMessage("Message sent successfully! I'll get back to you soon.");
        form.reset();
      },
      onError: () => {
        setErrorMessage("Failed to send message. Please try again.");
      }
    });
  }

  return (
    <SectionWrapper id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Left Col: Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-2">Let's Connect</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6">
              Have a project in mind?
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              I'm currently available for freelance work and open to full-time opportunities. Drop me a line if you want to build something exceptional together.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary/50 border border-border flex items-center justify-center text-primary">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Email</p>
                <a href="mailto:hello@fahimansary.dev" className="text-lg font-semibold hover:text-primary transition-colors">
                  hello@fahimansary.dev
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary/50 border border-border flex items-center justify-center text-primary">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Location</p>
                <p className="text-lg font-semibold">Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-4">Find me on</p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-secondary transition-all"
              >
                <Github size={18} />
                <span className="text-sm font-medium">GitHub</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-secondary transition-all"
              >
                <Linkedin size={18} />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-secondary transition-all"
              >
                <Twitter size={18} />
                <span className="text-sm font-medium">Twitter</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Col: Form */}
        <div>
          <Card className="glass-card p-6 md:p-8 rounded-2xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/80">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="bg-background/50 focus-visible:ring-primary/50 h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/80">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" type="email" className="bg-background/50 focus-visible:ring-primary/50 h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/80">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell me about your project..." 
                          className="min-h-[150px] bg-background/50 focus-visible:ring-primary/50 resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {successMessage && (
                  <div role="alert" className="flex items-start gap-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 text-sm font-medium">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    {successMessage}
                  </div>
                )}
                {errorMessage && (
                  <div role="alert" className="flex items-start gap-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 text-sm font-medium">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {errorMessage}
                  </div>
                )}

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-14 rounded-xl text-base font-semibold shadow-lg shadow-primary/20"
                  disabled={submitContact.isPending}
                >
                  {submitContact.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </Form>
          </Card>
        </div>

      </div>
    </SectionWrapper>
  );
}
