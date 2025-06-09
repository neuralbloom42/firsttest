import crypto from 'crypto';

export interface Wallet {
  address: string;
  seed: string;
}

export function createWallet(): Wallet {
  const seed = crypto.randomBytes(16).toString('hex');
  const address = crypto.createHash('sha256').update(seed).digest('hex');
  return { address, seed };
}
