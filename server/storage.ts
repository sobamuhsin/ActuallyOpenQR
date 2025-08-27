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
      'abandon', 'ability', 'absence', 'academy', 'account', 'achieve', 'acquire', 'address', 'advance', 'adviser',
      'airport', 'alcohol', 'already', 'ancient', 'annouce', 'anxiety', 'anybody', 'approve', 'archive', 'arrange',
      'article', 'artwork', 'athlete', 'attempt', 'attract', 'auction', 'average', 'balance', 'balloon', 'battery',
      'beach', 'because', 'bedroom', 'beneath', 'biology', 'blanket', 'breathe', 'brother', 'builder', 'cabinet',
      'calendar', 'capable', 'capture', 'careful', 'category', 'ceiling', 'century', 'ceramic', 'certain', 'chamber',
      'channel', 'chapter', 'charity', 'chemical', 'chicken', 'chimney', 'choice', 'citizen', 'classic', 'climate',
      'clothes', 'collect', 'college', 'combine', 'comfort', 'command', 'comment', 'common', 'company', 'compare',
      'compete', 'complex', 'compose', 'concept', 'conduct', 'confirm', 'connect', 'consent', 'consist', 'contact',
      'contain', 'content', 'contest', 'context', 'control', 'convert', 'cooking', 'council', 'country', 'courage',
      'creative', 'culture', 'current', 'custard', 'customer', 'dancing', 'danger', 'daughter', 'daylight', 'debate',
      'decision', 'decline', 'default', 'deliver', 'density', 'deposit', 'desktop', 'destroy', 'develop', 'diamond',
      'digital', 'diploma', 'direct', 'disease', 'display', 'divorce', 'doctor', 'dolphin', 'domain', 'doorway',
      'double', 'dragon', 'drawer', 'driver', 'during', 'dynamic', 'easily', 'ecology', 'economy', 'edition',
      'educate', 'element', 'elevator', 'embrace', 'emerge', 'emotion', 'employee', 'enable', 'energy', 'enforce',
      'enhance', 'english', 'enough', 'ensure', 'entire', 'episode', 'equally', 'escape', 'essence', 'estate',
      'ethics', 'evening', 'example', 'exclude', 'execute', 'exhibit', 'expand', 'expert', 'explore', 'express',
      'extreme', 'fabric', 'factory', 'failure', 'family', 'fantasy', 'feature', 'federal', 'female', 'fiction',
      'fifteen', 'finance', 'finger', 'fitness', 'flavor', 'flight', 'flower', 'folder', 'foreign', 'forever',
      'format', 'formula', 'fortune', 'forward', 'freedom', 'friday', 'friend', 'frozen', 'future', 'galaxy',
      'garage', 'garden', 'gateway', 'general', 'genuine', 'gesture', 'global', 'golden', 'govern', 'graphic',
      'ground', 'growth', 'guitar', 'handle', 'happen', 'harbor', 'header', 'health', 'heaven', 'height',
      'helmet', 'heroes', 'hidden', 'highway', 'holder', 'holiday', 'honest', 'horror', 'however', 'humble',
      'hungry', 'hunter', 'hurdle', 'hybrid', 'iceberg', 'ignore', 'image', 'impact', 'income', 'indeed',
      'indoor', 'infant', 'inform', 'injury', 'insect', 'inside', 'instal', 'intake', 'invest', 'invite',
      'island', 'itself', 'jacket', 'jaguar', 'jungle', 'junior', 'justice', 'kernel', 'kettle', 'kidney',
      'kitten', 'knight', 'ladder', 'language', 'laptop', 'launch', 'lawyer', 'leader', 'league', 'legacy',
      'length', 'lesson', 'letter', 'liberty', 'library', 'lighten', 'liquid', 'listen', 'living', 'locate',
      'locked', 'lonely', 'lumber', 'luxury', 'machine', 'magnet', 'mainly', 'manage', 'manual', 'margin',
      'marine', 'market', 'master', 'matter', 'meadow', 'medical', 'member', 'memory', 'mental', 'mentor',
      'method', 'middle', 'minded', 'mineral', 'minute', 'mirror', 'mobile', 'modern', 'modify', 'moment',
      'monday', 'monkey', 'mother', 'motion', 'museum', 'narrow', 'nation', 'native', 'nature', 'nearby',
      'needed', 'nephew', 'neural', 'nickel', 'nobody', 'normal', 'notice', 'novel', 'number', 'object',
      'obtain', 'occupy', 'office', 'online', 'option', 'orange', 'origin', 'output', 'oxygen', 'palace',
      'parent', 'parrot', 'partly', 'patent', 'patient', 'patrol', 'pattern', 'peanut', 'people', 'permit',
      'person', 'petrol', 'phrase', 'picnic', 'picture', 'pigeon', 'pillow', 'planet', 'player', 'please',
      'plenty', 'pocket', 'poetry', 'policy', 'polite', 'popcorn', 'portal', 'potato', 'powder', 'praise',
      'prayer', 'prefer', 'pretty', 'primal', 'prince', 'prison', 'profit', 'prompt', 'proper', 'proven',
      'public', 'purple', 'puzzle', 'python', 'quartz', 'rabbit', 'racing', 'random', 'ranger', 'rather',
      'reader', 'really', 'reason', 'recall', 'recipe', 'record', 'reduce', 'reform', 'refuse', 'region',
      'reject', 'relate', 'relief', 'remain', 'remark', 'remind', 'remove', 'render', 'repair', 'repeat',
      'report', 'rescue', 'resent', 'resist', 'result', 'retail', 'return', 'reveal', 'review', 'reward',
      'rhythm', 'ribbon', 'riches', 'riddle', 'rights', 'rising', 'ritual', 'robust', 'rocket', 'rubber',
      'runner', 'sacred', 'saddle', 'safely', 'salmon', 'sample', 'savage', 'scarce', 'scheme', 'school',
      'science', 'screen', 'script', 'season', 'second', 'secret', 'sector', 'secure', 'select', 'senate',
      'senior', 'series', 'settle', 'severe', 'shadow', 'shield', 'should', 'shower', 'signal', 'silver',
      'simple', 'sister', 'sketch', 'slogan', 'smooth', 'sniper', 'social', 'socket', 'solver', 'sorrow',
      'source', 'spirit', 'splash', 'spread', 'spring', 'square', 'stable', 'stands', 'status', 'stayed',
      'steady', 'stereo', 'sticky', 'stolen', 'stoned', 'strand', 'stream', 'street', 'string', 'stroke',
      'strong', 'studio', 'submit', 'subway', 'sudden', 'suffer', 'summer', 'summit', 'sunset', 'supply',
      'surely', 'survey', 'switch', 'symbol', 'system', 'tablet', 'taking', 'talent', 'target', 'teacup',
      'temple', 'tender', 'tennis', 'thanks', 'theory', 'thirty', 'though', 'thread', 'throne', 'thumbs',
      'ticket', 'tightly', 'timber', 'tissue', 'toggle', 'tomato', 'tongue', 'topics', 'toward', 'traced',
      'tracks', 'traded', 'travel', 'treaty', 'trendy', 'triple', 'trophy', 'trucks', 'trying', 'tunnel',
      'twelve', 'typing', 'unable', 'unfair', 'unhappy', 'unique', 'united', 'unless', 'unsafe', 'update',
      'uphold', 'upward', 'urgent', 'useful', 'vacant', 'valley', 'valued', 'vanish', 'varied', 'vector',
      'velvet', 'vendor', 'vertex', 'victim', 'viewer', 'virtue', 'vision', 'visual', 'volume', 'wander',
      'wanted', 'warped', 'wealth', 'weapon', 'weight', 'wicked', 'widely', 'window', 'winner', 'wisdom',
      'within', 'wonder', 'worked', 'worthy', 'writer', 'yellow', 'zombie'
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
