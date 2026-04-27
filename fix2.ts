import * as fs from 'fs';
import * as path from 'path';

const dir = path.join(process.cwd(), 'src', 'components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/bg-lux-black/g, 'bg-[#0F172A]');
  content = content.replace(/text-lux-black/g, 'text-slate-900');
  content = content.replace(/bg-chariow-yellow/g, 'bg-amber-500');
  content = content.replace(/text-chariow-yellow/g, 'text-amber-500');
  content = content.replace(/border-chariow-yellow/g, 'border-amber-500');
  content = content.replace(/text-white/g, 'text-slate-100');
  fs.writeFileSync(filePath, content, 'utf8');
}
