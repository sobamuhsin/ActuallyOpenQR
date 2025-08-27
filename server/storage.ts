import { type User, type InsertUser, type QrCode, type InsertQrCode } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getQrCode(id: string): Promise<QrCode | undefined>;
  createQrCode(qrCode: InsertQrCode): Promise<QrCode>;
  updateQrCode(id: string, targetUrl: string): Promise<QrCode | undefined>;
  verifySecurityPhrase(id: string, securityPhrase: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private qrCodes: Map<string, QrCode>;

  constructor() {
    this.users = new Map();
    this.qrCodes = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getQrCode(id: string): Promise<QrCode | undefined> {
    return this.qrCodes.get(id);
  }

  async createQrCode(insertQrCode: InsertQrCode): Promise<QrCode> {
    const id = this.generateShortId();
    const securityPhrase = this.generateSecurityPhrase();
    const qrCode: QrCode = { 
      ...insertQrCode, 
      id, 
      securityPhrase 
    };
    this.qrCodes.set(id, qrCode);
    return qrCode;
  }

  async updateQrCode(id: string, targetUrl: string): Promise<QrCode | undefined> {
    const qrCode = this.qrCodes.get(id);
    if (!qrCode) return undefined;
    
    const updatedQrCode = { ...qrCode, targetUrl };
    this.qrCodes.set(id, updatedQrCode);
    return updatedQrCode;
  }

  async verifySecurityPhrase(id: string, securityPhrase: string): Promise<boolean> {
    const qrCode = this.qrCodes.get(id);
    if (!qrCode) return false;
    
    return qrCode.securityPhrase.toLowerCase().trim() === securityPhrase.toLowerCase().trim();
  }

  private generateShortId(): string {
    // Generate a short, URL-safe ID
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  private generateSecurityPhrase(): string {
    const words = [
      'apple', 'banana', 'cherry', 'dream', 'eagle', 'forest', 'garden', 'happy', 'island', 'jungle',
      'kite', 'lemon', 'mountain', 'ocean', 'piano', 'quiet', 'river', 'sunset', 'tiger', 'umbrella',
      'violet', 'water', 'xylophone', 'yellow', 'zebra', 'anchor', 'bridge', 'castle', 'dolphin', 'emerald',
      'flame', 'globe', 'harmony', 'ivory', 'jazz', 'knight', 'lighthouse', 'melody', 'necklace', 'opal',
      'peacock', 'quartz', 'rainbow', 'starfish', 'telescope', 'universe', 'village', 'whisper', 'crystal', 'butterfly',
      'cloud', 'diamond', 'flower', 'moon', 'pearl', 'silk', 'thunder', 'wave', 'breeze', 'meadow'
    ];
    
    const selectedWords = [];
    const usedIndices = new Set();
    
    while (selectedWords.length < 10) {
      const index = Math.floor(Math.random() * words.length);
      if (!usedIndices.has(index)) {
        usedIndices.add(index);
        selectedWords.push(words[index]);
      }
    }
    
    return selectedWords.join(' ');
  }
}

export const storage = new MemStorage();
