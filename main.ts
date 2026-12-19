import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
// Sleepy owl barista pouring a crooked latte-art heart.
const here = dirname(fileURLToPath(import.meta.url));
const bot = process.env.MAKEFUN_BOT_DIR ?? here;
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(join(bot, 'art.jpg'), join(out, 'entry.png'));
