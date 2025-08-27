import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQrCodeSchema, updateQrCodeSchema } from "@shared/schema";
import QRCode from "qrcode";

export async function registerRoutes(app: Express): Promise<Server> {
  // Create QR Code
  app.post("/api/create", async (req, res) => {
    try {
      const validatedData = insertQrCodeSchema.parse(req.body);
      const qrCode = await storage.createQrCode(validatedData);
      
      // Generate QR code image as data URL
      const qrUrl = `${req.protocol}://${req.get('host')}/r/${qrCode.id}`;
      const qrImageDataUrl = await QRCode.toDataURL(qrUrl);
      
      res.json({
        id: qrCode.id,
        targetUrl: qrCode.targetUrl,
        securityPhrase: qrCode.securityPhrase,
        qrUrl,
        qrImageDataUrl
      });
    } catch (error) {
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Invalid request data" 
      });
    }
  });

  // Update QR Code
  app.post("/api/update/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateQrCodeSchema.parse(req.body);
      
      // Verify security phrase
      const isValidPhrase = await storage.verifySecurityPhrase(id, validatedData.securityPhrase);
      if (!isValidPhrase) {
        return res.status(401).json({ message: "Invalid security phrase or QR code ID" });
      }
      
      // Update the QR code
      const updatedQrCode = await storage.updateQrCode(id, validatedData.targetUrl);
      if (!updatedQrCode) {
        return res.status(404).json({ message: "QR code not found" });
      }
      
      res.json({
        id: updatedQrCode.id,
        targetUrl: updatedQrCode.targetUrl,
        message: "QR code updated successfully"
      });
    } catch (error) {
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Invalid request data" 
      });
    }
  });

  // Redirect endpoint
  app.get("/r/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const qrCode = await storage.getQrCode(id);
      
      if (!qrCode) {
        return res.status(404).send("QR code not found");
      }
      
      res.redirect(qrCode.targetUrl);
    } catch (error) {
      res.status(500).send("Internal server error");
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
