import * as fs from 'fs';
import * as path from 'path';

const dir = path.join(process.cwd(), 'src', 'components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/rounded-full/g, 'rounded');
  content = content.replace(/rounded-3xl/g, 'rounded-xl');
  content = content.replace(/rounded-\[2rem\]/g, 'rounded-xl');
  content = content.replace(/rounded-\[2\.5rem\]/g, 'rounded-xl');
  content = content.replace(/rounded-2xl/g, 'rounded-xl');
  
  content = content.replace(/text-lux-black\/60|text-lux-black\/70/g, 'text-slate-400');
  content = content.replace(/text-white\/60|text-white\/50|text-white\/70/g, 'text-slate-400');
  content = content.replace(/text-white\/40|text-white\/80/g, 'text-slate-300');
  
  content = content.replace(/bg-white\/5|bg-white\/10|bg-gray-50\/50/g, 'bg-slate-800/40');
  content = content.replace(/border-white\/10|border-white\/5|border-white\/20|border-lux-black\/5|border-lux-black\/10/g, 'border-slate-800');
  
  content = content.replace(/bg-lux-paper/g, 'bg-[#0a0f1d]');
  content = content.replace(/ring-lux-paper/g, 'ring-[#0a0f1d]');
  
  content = content.replace(/bg-white/g, 'bg-slate-900');
  content = content.replace(/text-lux-black/g, 'text-slate-100');
  
  content = content.replace(/bg-chariow-yellow text-slate-100/g, 'bg-amber-500 hover:bg-amber-600 text-slate-900 shadow-lg');
  content = content.replace(/bg-chariow-yellow\/5/g, 'bg-amber-500/5');
  content = content.replace(/bg-chariow-yellow\/10/g, 'bg-amber-500/10');
  content = content.replace(/bg-chariow-yellow\/20/g, 'bg-amber-500/20');
  
  fs.writeFileSync(filePath, content, 'utf8');
}

const appTsx = path.join(process.cwd(), 'src', 'App.tsx');
let appContent = fs.readFileSync(appTsx, 'utf8');
appContent = appContent.replace(/rounded-full/g, 'rounded');
appContent = appContent.replace(/border-white\/5/g, 'border-slate-800');
appContent = appContent.replace(/text-white\/40/g, 'text-slate-500');
appContent = appContent.replace(/text-lux-black/g, 'text-slate-100');
fs.writeFileSync(appTsx, appContent, 'utf8');
