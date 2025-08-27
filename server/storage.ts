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
      'within', 'wonder', 'worked', 'worthy', 'writer', 'yellow', 'zombie', 'absorb', 'abstract', 'absurd',
      'accent', 'accept', 'access', 'acclaim', 'accord', 'accuse', 'across', 'acting', 'action', 'active',
      'actual', 'adding', 'adjust', 'admire', 'admit', 'adopts', 'adults', 'afraid', 'africa', 'agenda',
      'agreed', 'ahead', 'aimed', 'aiming', 'alarm', 'album', 'alert', 'alien', 'align', 'alive',
      'allow', 'almost', 'alone', 'along', 'aloud', 'alpha', 'alter', 'always', 'amazed', 'amber',
      'amend', 'among', 'amount', 'ample', 'amused', 'anchor', 'angled', 'angry', 'animal', 'ankle',
      'annual', 'answer', 'anthem', 'apart', 'appear', 'apple', 'apply', 'arena', 'argue', 'arise',
      'armed', 'armor', 'around', 'arrow', 'ashame', 'asked', 'asleep', 'aspect', 'assert', 'assess',
      'assets', 'assist', 'assume', 'assure', 'attach', 'attack', 'attain', 'attend', 'attic', 'audio',
      'august', 'author', 'autumn', 'avenue', 'avoid', 'awake', 'award', 'aware', 'badge', 'badly',
      'baffle', 'bagel', 'bakery', 'bamboo', 'banana', 'banish', 'banner', 'barely', 'bargain', 'barrel',
      'basic', 'basket', 'battle', 'beacon', 'beaded', 'beaker', 'bearer', 'beaten', 'beauty', 'become',
      'beetle', 'before', 'behalf', 'behave', 'behind', 'belief', 'belong', 'beloved', 'bench', 'beside',
      'better', 'beyond', 'billion', 'binary', 'bishop', 'bizarre', 'blanck', 'blazer', 'blended', 'blight',
      'blind', 'block', 'blonde', 'blood', 'bloom', 'blown', 'board', 'boast', 'boiled', 'bombed',
      'bonded', 'booked', 'border', 'boring', 'bottle', 'bottom', 'bought', 'bounce', 'bounds', 'boxing',
      'branch', 'brands', 'brave', 'bread', 'break', 'breed', 'brick', 'bride', 'brief', 'bright',
      'brings', 'broad', 'broke', 'bronze', 'brook', 'brown', 'brush', 'bubble', 'budget', 'build',
      'built', 'bundle', 'burden', 'bureau', 'buried', 'burned', 'burst', 'button', 'buying', 'cables',
      'cactus', 'called', 'calm', 'camera', 'campus', 'cancel', 'candle', 'cannon', 'cannot', 'canvas',
      'carbon', 'career', 'caring', 'carpet', 'carrot', 'carved', 'casino', 'casual', 'caught', 'caused',
      'caution', 'cavity', 'ceased', 'center', 'cereal', 'chain', 'chairs', 'chance', 'change', 'chaos',
      'charge', 'charm', 'chart', 'chase', 'cheap', 'check', 'cheese', 'chest', 'chief', 'child',
      'china', 'chips', 'choirs', 'choose', 'chosen', 'chrome', 'chunk', 'church', 'circle', 'cited',
      'claim', 'clamp', 'clarity', 'clash', 'class', 'clean', 'clear', 'clerk', 'click', 'cliff',
      'climb', 'clock', 'close', 'cloud', 'clown', 'clubs', 'clues', 'coach', 'coast', 'codes',
      'coffee', 'coins', 'color', 'comic', 'coming', 'commit', 'common', 'comply', 'coral', 'corner',
      'cosmic', 'couch', 'could', 'count', 'court', 'cover', 'craft', 'crane', 'crash', 'crazy',
      'cream', 'create', 'creek', 'crime', 'crisp', 'crops', 'cross', 'crowd', 'crown', 'crude',
      'crush', 'curve', 'cycle', 'daily', 'dairy', 'daisy', 'dance', 'dared', 'darks', 'dates',
      'dealt', 'death', 'debut', 'decal', 'decay', 'decks', 'deeds', 'deep', 'defer', 'deity',
      'delay', 'delta', 'delve', 'demon', 'dense', 'depot', 'depth', 'derby', 'desk', 'devil',
      'diary', 'dice', 'died', 'diet', 'digit', 'dime', 'dined', 'dirty', 'disco', 'disk',
      'ditty', 'dived', 'dizzy', 'dock', 'dodge', 'doing', 'dolls', 'dome', 'done', 'doom',
      'doors', 'doubt', 'dozen', 'draft', 'drain', 'drama', 'drank', 'drawn', 'dream', 'dress',
      'dried', 'drift', 'drill', 'drink', 'drive', 'drone', 'drove', 'drugs', 'drums', 'drunk',
      'dryer', 'ducks', 'dunes', 'dusty', 'dutch', 'dwarf', 'dying', 'eager', 'early', 'earth',
      'eased', 'eaten', 'eater', 'ebony', 'echos', 'edges', 'eerie', 'eight', 'elbow', 'elder',
      'elect', 'elite', 'empty', 'ended', 'enemy', 'enjoy', 'enter', 'entry', 'equal', 'error',
      'event', 'every', 'exact', 'exams', 'excel', 'exist', 'exits', 'extra', 'faced', 'facts',
      'faded', 'fails', 'faint', 'fairy', 'faith', 'false', 'fancy', 'fatal', 'fault', 'favor',
      'feast', 'feeds', 'feels', 'fence', 'fetch', 'fever', 'field', 'fiery', 'fifth', 'fight',
      'filed', 'fills', 'films', 'final', 'finds', 'finer', 'fired', 'first', 'fixed', 'flags',
      'flame', 'flash', 'flask', 'flesh', 'flies', 'float', 'flock', 'flood', 'floor', 'flour',
      'flows', 'fluid', 'flush', 'focal', 'focus', 'foggy', 'folks', 'fonts', 'foods', 'force',
      'forge', 'forms', 'forth', 'forty', 'forum', 'found', 'frame', 'fraud', 'fresh', 'fridge',
      'fried', 'front', 'frost', 'fruit', 'fully', 'funds', 'funky', 'funny', 'furry', 'fused',
      'gains', 'games', 'gamma', 'gates', 'gears', 'genes', 'genus', 'gifts', 'girls', 'given',
      'gives', 'glass', 'globe', 'glory', 'glove', 'glued', 'goals', 'goats', 'going', 'goods',
      'grace', 'grade', 'grain', 'grand', 'grant', 'grape', 'graph', 'grasp', 'grass', 'grave',
      'great', 'greek', 'green', 'greet', 'grief', 'grill', 'grind', 'grips', 'gross', 'group',
      'grown', 'grows', 'guard', 'guess', 'guest', 'guide', 'guild', 'guilt', 'habit', 'hairs',
      'halls', 'hands', 'handy', 'happy', 'harms', 'harsh', 'haste', 'hated', 'haunt', 'haven',
      'hawks', 'heads', 'heals', 'heard', 'heart', 'heavy', 'hedge', 'heels', 'herbs', 'hides',
      'hills', 'hints', 'hired', 'holds', 'holes', 'honey', 'hooks', 'hopes', 'horns', 'horse',
      'hosts', 'hotel', 'hours', 'house', 'hover', 'human', 'humor', 'hurry', 'hyper', 'icons',
      'ideal', 'ideas', 'idiom', 'idols', 'igloo', 'image', 'imply', 'inbox', 'index', 'inner',
      'input', 'ions', 'items', 'ivory', 'jaded', 'jails', 'jeans', 'jewel', 'joins', 'joint',
      'jokes', 'jolly', 'judge', 'juice', 'jumbo', 'jumps', 'keeps', 'kicks', 'kills', 'kinds',
      'kings', 'knife', 'knits', 'knock', 'knots', 'knows', 'label', 'labor', 'laced', 'lacks',
      'lakes', 'lamps', 'lands', 'lanes', 'large', 'laser', 'latch', 'later', 'laugh', 'layer',
      'leads', 'leafs', 'learn', 'lease', 'least', 'leave', 'ledge', 'legal', 'lemon', 'level',
      'lever', 'light', 'liked', 'likes', 'limit', 'lined', 'links', 'lions', 'lists', 'lived',
      'liver', 'lives', 'loads', 'loans', 'lobby', 'local', 'locks', 'lodge', 'logic', 'logos',
      'looks', 'loops', 'loose', 'lords', 'loses', 'loved', 'lover', 'loves', 'lower', 'loyal',
      'lucky', 'lunar', 'lunch', 'lungs', 'lying', 'lyric', 'macro', 'magic', 'magma', 'mails',
      'major', 'maker', 'makes', 'males', 'mango', 'manor', 'maple', 'march', 'marks', 'marry',
      'masks', 'match', 'mated', 'mates', 'maths', 'maybe', 'mayor', 'meals', 'means', 'meant',
      'meats', 'medal', 'media', 'meets', 'melon', 'melts', 'memos', 'merch', 'mercy', 'merge',
      'merit', 'merry', 'messy', 'metal', 'meter', 'metro', 'micro', 'might', 'miles', 'minds',
      'mines', 'minor', 'minus', 'mixed', 'mixer', 'mixes', 'modem', 'modes', 'mogul', 'moist',
      'moles', 'money', 'monks', 'month', 'moods', 'moral', 'motor', 'motto', 'mound', 'mount',
      'mouse', 'mouth', 'moved', 'mover', 'moves', 'movie', 'mowed', 'multi', 'mural', 'music',
      'myths', 'nails', 'naked', 'named', 'names', 'nasty', 'naval', 'needs', 'nerdy', 'nerve',
      'never', 'newer', 'newly', 'night', 'ninth', 'noble', 'nodes', 'noise', 'norms', 'north',
      'noted', 'notes', 'novel', 'nurse', 'nutty', 'oaths', 'ocean', 'offer', 'often', 'older',
      'olive', 'omega', 'onion', 'opens', 'opera', 'orbit', 'order', 'organ', 'other', 'ought',
      'ounce', 'outer', 'owned', 'owner', 'paced', 'packs', 'pages', 'paint', 'pairs', 'panel',
      'panic', 'pants', 'paper', 'parks', 'parts', 'party', 'pasta', 'paste', 'patch', 'paths',
      'pause', 'peach', 'peace', 'peaks', 'pearl', 'pedal', 'penny', 'perks', 'phase', 'phone',
      'photo', 'piano', 'picks', 'piece', 'pilot', 'pinch', 'pipes', 'pitch', 'pizza', 'place',
      'plain', 'plane', 'plank', 'plant', 'plate', 'plays', 'plaza', 'plots', 'plugs', 'poems',
      'poets', 'point', 'poker', 'polar', 'polls', 'pools', 'porch', 'ports', 'posed', 'posts',
      'pound', 'power', 'press', 'price', 'pride', 'prime', 'print', 'prior', 'prize', 'probe',
      'proof', 'props', 'proud', 'prove', 'proxy', 'psalm', 'pulls', 'pulse', 'pumps', 'punch',
      'pupil', 'purse', 'pushy', 'putty', 'queen', 'query', 'quest', 'queue', 'quick', 'quiet',
      'quilt', 'quite', 'quota', 'quote', 'races', 'radar', 'radio', 'rails', 'rainy', 'raise',
      'rally', 'ranch', 'rapid', 'rates', 'ratio', 'reach', 'reads', 'ready', 'realm', 'rebel',
      'recap', 'refer', 'reign', 'relax', 'relay', 'remix', 'renew', 'reply', 'reset', 'rides',
      'ridge', 'right', 'rigid', 'rings', 'rinse', 'risks', 'rival', 'roads', 'roast', 'robes',
      'robot', 'rocks', 'roles', 'rolls', 'roman', 'roofs', 'rooms', 'roots', 'ropes', 'roses',
      'rough', 'round', 'route', 'royal', 'rugby', 'ruins', 'rules', 'rumor', 'rural', 'rusty',
      'safer', 'saint', 'salad', 'sales', 'salon', 'salsa', 'salty', 'sandy', 'sauce', 'saved',
      'saver', 'saves', 'scale', 'scamp', 'scare', 'scarf', 'scene', 'scent', 'scope', 'score',
      'scout', 'scrap', 'seals', 'seats', 'seeds', 'seems', 'sells', 'sends', 'sense', 'serve',
      'seven', 'shade', 'shake', 'shall', 'shame', 'shape', 'share', 'shark', 'sharp', 'sheds',
      'sheep', 'sheet', 'shelf', 'shell', 'shift', 'shine', 'ships', 'shirt', 'shock', 'shoes',
      'shoot', 'shops', 'shore', 'short', 'shots', 'shown', 'shows', 'sides', 'sight', 'signs',
      'silly', 'since', 'sings', 'sinks', 'sites', 'sixth', 'sixty', 'sizes', 'skill', 'skins',
      'skips', 'skull', 'slabs', 'slate', 'sleep', 'slice', 'slide', 'slope', 'slots', 'slowly',
      'slugs', 'small', 'smart', 'smile', 'smoke', 'snack', 'snake', 'snaps', 'sneak', 'sniff',
      'snore', 'snow', 'soapy', 'socks', 'solar', 'solid', 'solve', 'songs', 'sonic', 'sorry',
      'sorts', 'souls', 'sound', 'south', 'space', 'spare', 'spark', 'speak', 'speed', 'spell',
      'spend', 'spent', 'spice', 'spied', 'spine', 'split', 'spoke', 'spoon', 'sport', 'spots',
      'spray', 'stack', 'staff', 'stage', 'stair', 'stake', 'stamp', 'stand', 'stare', 'start',
      'state', 'stays', 'steal', 'steam', 'steel', 'steep', 'steer', 'stems', 'steps', 'stern',
      'stick', 'still', 'sting', 'stock', 'stone', 'stood', 'stool', 'stops', 'store', 'storm',
      'story', 'strip', 'stuck', 'study', 'stuff', 'style', 'sugar', 'suite', 'suits', 'sunny',
      'super', 'surge', 'sweet', 'swept', 'swift', 'swing', 'sword', 'table', 'tacky', 'taken',
      'takes', 'tales', 'talks', 'tanks', 'tapes', 'tarps', 'tasks', 'taste', 'taxes', 'teach',
      'teams', 'tears', 'teens', 'teeth', 'tells', 'tempo', 'tends', 'tense', 'tenth', 'terms',
      'tests', 'texts', 'thank', 'theft', 'their', 'theme', 'there', 'these', 'thick', 'thief',
      'thing', 'think', 'third', 'those', 'three', 'threw', 'throw', 'thumb', 'thugs', 'tidal',
      'tides', 'tight', 'tiles', 'timer', 'times', 'tired', 'title', 'toast', 'today', 'token',
      'tools', 'tooth', 'topic', 'torch', 'total', 'touch', 'tough', 'tower', 'towns', 'toxic',
      'track', 'trade', 'trail', 'train', 'trash', 'treat', 'trees', 'trend', 'trial', 'tribe',
      'trick', 'tried', 'tries', 'trips', 'trout', 'truck', 'truly', 'trunk', 'trust', 'truth',
      'tubes', 'tuned', 'turns', 'tutor', 'twins', 'twist', 'typed', 'types', 'ultra', 'uncle',
      'under', 'union', 'units', 'unity', 'until', 'upper', 'upset', 'urban', 'urged', 'usage',
      'users', 'using', 'usual', 'valid', 'value', 'vapor', 'vault', 'venue', 'verbs', 'verse',
      'video', 'views', 'vinyl', 'viral', 'virus', 'visit', 'vital', 'vivid', 'vocal', 'voice',
      'voids', 'voted', 'votes', 'vowel', 'wages', 'waist', 'waits', 'wakes', 'walks', 'walls',
      'wants', 'wards', 'warms', 'warns', 'waste', 'watch', 'waves', 'waxed', 'weary', 'weeds',
      'weeks', 'weird', 'wells', 'whale', 'wheat', 'wheel', 'where', 'which', 'while', 'whips',
      'white', 'whole', 'whose', 'width', 'wilds', 'winds', 'wines', 'wings', 'winks', 'wiped',
      'wipes', 'wired', 'wires', 'witch', 'wives', 'woman', 'women', 'words', 'works', 'world',
      'worms', 'worry', 'worse', 'worst', 'worth', 'would', 'wrap', 'write', 'wrong', 'wrote',
      'yards', 'years', 'yeast', 'young', 'yours', 'youth', 'zones'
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
