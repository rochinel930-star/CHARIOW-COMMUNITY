import * as fs from 'fs';
import * as path from 'path';

const dir = path.join(process.cwd(), 'src', 'components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace Chariots with Chariow (except if it's already Chariow)
  content = content.replace(/Chariots/g, 'Chariow');

  // Enhance primary buttons for a more digital e-commerce feel
  content = content.replace(/bg-amber-500 hover:bg-amber-600 text-slate-900 shadow-lg/g, 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] border border-yellow-300/50');
  
  content = content.replace(/bg-amber-500 text-slate-900/g, 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-yellow-300/50');

  fs.writeFileSync(filePath, content, 'utf8');
}

const appTsx = path.join(process.cwd(), 'src', 'App.tsx');
let appContent = fs.readFileSync(appTsx, 'utf8');
appContent = appContent.replace(/Chariots/g, 'Chariow');
fs.writeFileSync(appTsx, appContent, 'utf8');
