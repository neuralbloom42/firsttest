// Simple wallet generator using random seed and address derived from SHA-256.
declare var require: any;
const crypto = require('crypto');

const WORDS = [
  'alpha', 'bravo', 'charlie', 'delta', 'echo', 'foxtrot', 'golf', 'hotel',
  'india', 'juliet', 'kilo', 'lima', 'mike', 'november', 'oscar', 'papa',
  'quebec', 'romeo', 'sierra', 'tango', 'uniform', 'victor', 'whiskey',
  'xray', 'yankee', 'zulu'
];

export interface Wallet {
  address: string;
  seed: string;
}

export function createWallet(): Wallet {
  const seedWords: string[] = [];
  for (let i = 0; i < 12; i++) {
    const idx = crypto.randomInt(0, WORDS.length);
    seedWords.push(WORDS[idx]);
  }
  const seed = seedWords.join(' ');
  const address = crypto.createHash('sha256').update(seed).digest('hex').slice(0, 40);
  return { address, seed };
}
