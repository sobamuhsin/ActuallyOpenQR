import { QrGenerator } from "@/components/qr-generator";
import { QrUpdater } from "@/components/qr-updater";
import { QrResult } from "@/components/qr-result";
import { ThemeToggle } from "@/components/theme-toggle";
import { useState } from "react";

interface QrCodeData {
  id: string;
  targetUrl: string;
  securityPhrase: string;
  qrUrl: string;
  qrImageDataUrl: string;
}

export default function Home() {
  const [generatedQrCode, setGeneratedQrCode] = useState<QrCodeData | null>(null);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const handleQrGenerated = (qrData: QrCodeData) => {
    setGeneratedQrCode(qrData);
    setUpdateSuccess(false);
  };

  const handleUpdateSuccess = () => {
    setUpdateSuccess(true);
    setTimeout(() => setUpdateSuccess(false), 5000);
  };

  return (
    <div className="bg-background text-foreground font-sans min-h-screen">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1"></div>
            <div className="flex items-center justify-center space-x-3">
              <i className="fas fa-qrcode text-primary text-3xl"></i>
              <h1 className="text-2xl font-bold text-foreground">Dynamic QR Generator</h1>
            </div>
            <div className="flex-1 flex justify-end">
              <ThemeToggle />
            </div>
          </div>
          <p className="text-center text-muted-foreground mt-2">Generate secure, updatable QR codes without registration</p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        {/* QR Generation Form */}
        <QrGenerator onQrGenerated={handleQrGenerated} />

        {/* QR Result */}
        {generatedQrCode && (
          <QrResult qrCode={generatedQrCode} />
        )}

        {/* Update QR Form */}
        <QrUpdater onUpdateSuccess={handleUpdateSuccess} />

        {/* Success Alert */}
        {updateSuccess && (
          <section className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 fade-in">
            <div className="flex items-center space-x-3">
              <i className="fas fa-check-circle text-secondary text-xl"></i>
              <div>
                <h3 className="font-semibold text-secondary">QR Code Updated Successfully</h3>
                <p className="text-sm text-muted-foreground">Your QR code now points to the new destination URL.</p>
              </div>
            </div>
          </section>
        )}

        {/* Info Section */}
        <section className="bg-muted/50 rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <i className="fas fa-info-circle text-accent mr-2"></i>
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">1</div>
              <h3 className="font-medium">Generate</h3>
              <p className="text-muted-foreground">Enter any URL to create a QR code and receive a unique security phrase.</p>
            </div>
            
            <div className="space-y-2">
              <div className="w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold">2</div>
              <h3 className="font-medium">Share</h3>
              <p className="text-muted-foreground">Use your QR code anywhere. It will always redirect to your current target URL.</p>
            </div>
            
            <div className="space-y-2">
              <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">3</div>
              <h3 className="font-medium">Update</h3>
              <p className="text-muted-foreground">Change the destination anytime using your QR ID and security phrase.</p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-card rounded border border-border">
            <h4 className="font-medium mb-2 flex items-center">
              <i className="fas fa-shield-alt text-accent mr-2"></i>
              Security Features
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• No registration required - completely anonymous</li>
              <li>• 10-word security phrases provide strong protection</li>
              <li>• QR codes never change, only their destinations</li>
              <li>• No tracking or analytics collected</li>
            </ul>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center">
          <p className="text-muted-foreground text-sm">
            Dynamic QR Generator - Secure, Anonymous, and Always Updatable
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Built with Express.js • No data collection • Open source
          </p>
        </div>
      </footer>
    </div>
  );
}
