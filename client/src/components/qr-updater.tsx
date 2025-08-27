import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateQrCodeSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { z } from "zod";
import { useState } from "react";

const formSchema = z.object({
  qrId: z.string().min(1, "QR Code ID is required"),
  targetUrl: z.string().min(1, "URL is required").transform((url, ctx) => {
    // If URL doesn't start with protocol, add https://
    if (!url.match(/^https?:\/\//)) {
      url = 'https://' + url;
    }
    
    // Validate the final URL
    try {
      new URL(url);
      return url;
    } catch {
      ctx.addIssue({
        code: z.ZodIssueCode.invalid_string,
        validation: "url",
        message: "Please enter a valid URL",
      });
      return z.NEVER;
    }
  }),
  securityPhrase: z.string().min(1, "Security phrase is required"),
});

type FormData = z.infer<typeof formSchema>;

interface QrUpdaterProps {
  onUpdateSuccess: () => void;
}

export function QrUpdater({ onUpdateSuccess }: QrUpdaterProps) {
  const { toast } = useToast();
  const [error, setError] = useState<string | null>(null);
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      qrId: "",
      targetUrl: "",
      securityPhrase: "",
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const { qrId, ...updateData } = data;
      const response = await apiRequest("POST", `/api/update/${qrId}`, updateData);
      return response.json();
    },
    onSuccess: () => {
      setError(null);
      onUpdateSuccess();
      form.reset();
      toast({
        title: "Success",
        description: "QR code updated successfully!",
      });
    },
    onError: (error) => {
      const errorMessage = error.message || "Failed to update QR code";
      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    setError(null);
    updateMutation.mutate(data);
  };

  return (
    <>
      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <i className="fas fa-edit text-accent mr-2"></i>
            Update Existing QR Code
          </h2>
          
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="qr-id" className="block text-sm font-medium text-foreground mb-2">
                QR Code ID
              </Label>
              <Input 
                type="text" 
                id="qr-id" 
                placeholder="abc123def"
                data-testid="input-qr-id"
                {...form.register("qrId")}
              />
              {form.formState.errors.qrId && (
                <p className="text-destructive text-sm mt-1">
                  {form.formState.errors.qrId.message}
                </p>
              )}
            </div>
            
            <div>
              <Label htmlFor="new-target-url" className="block text-sm font-medium text-foreground mb-2">
                New Target URL
              </Label>
              <Input 
                type="text" 
                id="new-target-url" 
                placeholder="newdestination.com or https://newdestination.com"
                data-testid="input-new-target-url"
                {...form.register("targetUrl")}
              />
              {form.formState.errors.targetUrl && (
                <p className="text-destructive text-sm mt-1">
                  {form.formState.errors.targetUrl.message}
                </p>
              )}
            </div>
            
            <div>
              <Label htmlFor="security-phrase" className="block text-sm font-medium text-foreground mb-2">
                Security Phrase
              </Label>
              <Textarea 
                id="security-phrase" 
                rows={2}
                placeholder="blue apple sun river stone cat car leaf sky dream"
                className="resize-none"
                data-testid="textarea-security-phrase"
                {...form.register("securityPhrase")}
              />
              {form.formState.errors.securityPhrase && (
                <p className="text-destructive text-sm mt-1">
                  {form.formState.errors.securityPhrase.message}
                </p>
              )}
              <p className="text-xs text-muted-foreground mt-1">Enter the 10-word security phrase from when you created the QR code</p>
            </div>
            
            <Button 
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              disabled={updateMutation.isPending}
              data-testid="button-update-qr"
            >
              {updateMutation.isPending ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Updating...
                </>
              ) : (
                <>
                  <i className="fas fa-sync-alt mr-2"></i>
                  Update QR Code Target
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Error Alert */}
      {error && (
        <Card className="bg-destructive/10 border-destructive/20 fade-in">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <i className="fas fa-exclamation-triangle text-destructive text-xl"></i>
              <div>
                <h3 className="font-semibold text-destructive">Error</h3>
                <p className="text-sm text-muted-foreground" data-testid="text-error-message">{error}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
