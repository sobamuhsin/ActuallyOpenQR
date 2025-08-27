import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertQrCodeSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { z } from "zod";

const formSchema = insertQrCodeSchema.extend({
  targetUrl: z.string().url("Please enter a valid URL"),
});

type FormData = z.infer<typeof formSchema>;

interface QrCodeResponse {
  id: string;
  targetUrl: string;
  securityPhrase: string;
  qrUrl: string;
  qrImageDataUrl: string;
}

interface QrGeneratorProps {
  onQrGenerated: (qrData: QrCodeResponse) => void;
}

export function QrGenerator({ onQrGenerated }: QrGeneratorProps) {
  const { toast } = useToast();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      targetUrl: "",
    },
  });

  const generateMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/create", data);
      return response.json() as Promise<QrCodeResponse>;
    },
    onSuccess: (data) => {
      onQrGenerated(data);
      form.reset();
      toast({
        title: "QR Code Generated",
        description: "Your QR code has been created successfully!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate QR code",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    generateMutation.mutate(data);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <i className="fas fa-plus-circle text-primary mr-2"></i>
          Generate New QR Code
        </h2>
        
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="target-url" className="block text-sm font-medium text-foreground mb-2">
              Target URL
            </Label>
            <Input 
              type="url" 
              id="target-url" 
              placeholder="https://example.com"
              data-testid="input-target-url"
              {...form.register("targetUrl")}
            />
            {form.formState.errors.targetUrl && (
              <p className="text-destructive text-sm mt-1">
                {form.formState.errors.targetUrl.message}
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-1">Enter the URL you want your QR code to redirect to</p>
          </div>
          
          <Button 
            type="submit"
            className="w-full"
            disabled={generateMutation.isPending}
            data-testid="button-generate-qr"
          >
            {generateMutation.isPending ? (
              <>
                <i className="fas fa-spinner fa-spin mr-2"></i>
                Generating...
              </>
            ) : (
              <>
                <i className="fas fa-magic mr-2"></i>
                Generate QR Code
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
