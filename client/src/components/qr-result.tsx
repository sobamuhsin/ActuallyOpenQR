import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface QrCodeData {
  id: string;
  targetUrl: string;
  securityPhrase: string;
  qrUrl: string;
  qrImageDataUrl: string;
}

interface QrResultProps {
  qrCode: QrCodeData;
}

export function QrResult({ qrCode }: QrResultProps) {
  const { toast } = useToast();

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied",
        description: `${label} copied to clipboard!`,
      });
    } catch {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const downloadQrCode = () => {
    const link = document.createElement('a');
    link.download = `qr-code-${qrCode.id}.png`;
    link.href = qrCode.qrImageDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="fade-in">
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center text-secondary">
          <i className="fas fa-check-circle mr-2"></i>
          QR Code Generated Successfully
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* QR Code Display */}
          <div className="flex flex-col items-center">
            <div className="bg-white p-4 rounded-lg border-2 border-border shadow-sm">
              <img 
                src={qrCode.qrImageDataUrl} 
                alt="Generated QR Code"
                className="w-48 h-48"
                data-testid="img-qr-code"
              />
            </div>
            
            <div className="mt-4 space-y-2">
              <Button 
                variant="outline" 
                onClick={downloadQrCode}
                className="flex items-center justify-center space-x-2"
                data-testid="button-download-qr"
              >
                <i className="fas fa-download"></i>
                <span>Download PNG</span>
              </Button>
              <p className="text-xs text-muted-foreground text-center">Right-click to save image</p>
            </div>
          </div>
          
          {/* QR Details */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">QR Code ID</label>
              <div className="flex items-center space-x-2">
                <code className="flex-1 bg-muted px-3 py-2 rounded text-sm font-mono" data-testid="text-qr-id">
                  {qrCode.id}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(qrCode.id, "QR Code ID")}
                  data-testid="button-copy-id"
                >
                  <i className="fas fa-copy"></i>
                </Button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">QR Code URL</label>
              <div className="flex items-center space-x-2">
                <code className="flex-1 bg-muted px-3 py-2 rounded text-sm font-mono break-all" data-testid="text-qr-url">
                  {qrCode.qrUrl}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(qrCode.qrUrl, "QR Code URL")}
                  data-testid="button-copy-url"
                >
                  <i className="fas fa-copy"></i>
                </Button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Current Target</label>
              <div className="flex items-center space-x-2">
                <code className="flex-1 bg-muted px-3 py-2 rounded text-sm break-all" data-testid="text-target-url">
                  {qrCode.targetUrl}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open(qrCode.targetUrl, '_blank')}
                  data-testid="button-visit-target"
                >
                  <i className="fas fa-external-link-alt"></i>
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Security Phrase */}
        <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
          <div className="flex items-start space-x-3">
            <i className="fas fa-shield-alt text-accent text-xl mt-1"></i>
            <div className="flex-1">
              <h3 className="font-semibold text-accent mb-2">Security Phrase</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Save this 10-word phrase to update your QR code's destination later. Keep it secure!
              </p>
              <div className="bg-card p-3 rounded border border-border">
                <code className="security-phrase text-sm font-medium" data-testid="text-security-phrase">
                  {qrCode.securityPhrase}
                </code>
              </div>
              <div className="flex items-center space-x-2 mt-3">
                <Button
                  size="sm"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  onClick={() => copyToClipboard(qrCode.securityPhrase, "Security phrase")}
                  data-testid="button-copy-phrase"
                >
                  <i className="fas fa-copy mr-2"></i>
                  <span>Copy Phrase</span>
                </Button>
                <span className="text-xs text-muted-foreground">⚠️ Store this safely - it cannot be recovered</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
