/** Read-only source snapshot; every output is confined to this website repository. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import ts from 'typescript';
import postcss from 'postcss';
const root = path.resolve(import.meta.dirname, '..');
const source = path.resolve(root, '../khodrochare-app');
const manifestPath = path.join(root, 'docs/customer-app-source-snapshot.json');
const hash = value => crypto.createHash('sha256').update(value).digest('hex');
function files(directory) { return fs.readdirSync(directory, {withFileTypes:true}).flatMap(entry => entry.isDirectory() ? files(path.join(directory,entry.name)) : [path.join(directory,entry.name)]); }
const inputs = [...files(path.join(source,'src')), ...files(path.join(source,'public')).filter(file=>!file.endsWith('.zip'))];
const snapshot = Object.fromEntries(inputs.map(file=>[path.relative(source,file).replaceAll('\\','/'),hash(fs.readFileSync(file))]));
if (process.argv.includes('--verify-sources')) {
  if (JSON.stringify(snapshot)!==JSON.stringify(JSON.parse(fs.readFileSync(manifestPath,'utf8')))) throw new Error('Source snapshot changed');
  console.log(`Verified ${inputs.length} original source/assets unchanged`);
  process.exit(0);
}
if (!process.argv.includes('--write')) throw new Error('Pass --write for the initial snapshot only; do not overwrite adapted portal code.');
if (fs.existsSync(path.join(root,'src/customer-app')) && !process.argv.includes('--refresh-original-snapshot')) throw new Error('Portal already exists; refusing to overwrite adaptations.');
function write(relative, value) { const target=path.resolve(root,relative); if(!target.startsWith(root+path.sep))throw new Error('Outside target'); fs.mkdirSync(path.dirname(target),{recursive:true}); fs.writeFileSync(target,value); }
const routes=['/complete-profile','/forgot-password','/login-otp','/register','/home','/diagnostic','/imports/cars','/imports/parts','/hall/showrooms','/hall/listing','/hall/payment','/hall/chat','/payment/return'];
const assets = new Set(inputs.filter(file=>file.includes(`${path.sep}public${path.sep}`)).map(file=>'/'+path.relative(path.join(source,'public'),file).replaceAll('\\','/')));
function textValue(value, node) {
  if (value.startsWith('@/')) return '@/customer-app/'+value.slice(2);
  if (assets.has(value.split('?')[0])) return '/customer-app'+value;
  if (['/slides/','/icons/','/market-sources/'].some(prefix=>value.startsWith(prefix))) return '/customer-app'+value;
  if (value === 'leaflet/dist/leaflet.css') return '@/customer-app/leaflet-scoped.css';
  let ancestor=node;
  while (ancestor && !ts.isStatement(ancestor)) {
    if(ts.isCallExpression(ancestor) && ['api','startGateway','fetch'].includes(ancestor.expression.getText())) return value;
    ancestor=ancestor.parent;
  }
  if(value==='/') {
    let parent=node.parent;
    while(parent && !ts.isStatement(parent)) {
      if(ts.isJsxAttribute(parent) && parent.name.getText()==='href' || ts.isCallExpression(parent) && /(?:router\.(?:push|replace|prefetch)|location\.(?:assign|replace))$/.test(parent.expression.getText()))return '/panel';
      parent=parent.parent;
    }
    return value;
  }
  if (routes.some(route=>value===route || value.startsWith(route+'?') || value.startsWith(route+'/') || value.startsWith(route+'#'))) return '/panel'+value;
  return value;
}
function script(file, value) {
  const ast=ts.createSourceFile(file,value,ts.ScriptTarget.Latest,true,file.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);
  const edits=[];
  function visit(node) {
    if(ts.isStringLiteral(node)||ts.isNoSubstitutionTemplateLiteral(node)||ts.isTemplateHead(node)) {
      const original=node.text, replacement=textValue(original,node);
      if(replacement!==original) {
        const start=node.getStart(ast)+1;
        const end=node.end-(ts.isTemplateHead(node)?2:1);
        edits.push({start,end,value:replacement});
      }
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);
  for(const edit of edits.sort((a,b)=>b.start-a.start))value=value.slice(0,edit.start)+edit.value+value.slice(edit.end);
  return value.replaceAll('process.env.NEXT_PUBLIC_API_BASE_URL','process.env.NEXT_PUBLIC_CUSTOMER_API_BASE_URL').replaceAll('process.env.NEXT_PUBLIC_SOCKET_URL','process.env.NEXT_PUBLIC_CUSTOMER_SOCKET_URL');
}
function css(value) {
  const tree=postcss.parse(value);
  const animations=new Map();
  tree.walkAtRules(/keyframes$/, rule=>{const name=rule.params;animations.set(name,'customer-'+name);rule.params='customer-'+name;});
  tree.walkRules(rule=>{
    if(rule.parent?.type==='atrule' && /keyframes$/.test(rule.parent.name))return;
    rule.selectors=rule.selectors.map(selector=>{
      if(/(^|[\s>+~,])(?:html|body|:root)(?=[\s.#:[>+~,]|$)/.test(selector))return selector.replace(/(^|[\s>+~,])(?:html|body|:root)(?=[\s.#:[>+~,]|$)/g,'$1.customer-portal');
      return '.customer-portal '+selector;
    });
  });
  tree.walkDecls(decl=>{
    if(decl.prop.startsWith('animation'))for(const [from,to] of animations)decl.value=decl.value.replace(new RegExp('\\b'+from+'\\b','g'),to);
    decl.value=decl.value.replace(/url\((["']?)(\/[^)"']+)\1\)/g,(all,quote,url)=>assets.has(url)?`url(${quote}/customer-app${url}${quote})`:all);
  });
  return tree.toString();
}
for(const file of inputs) {
  const relative=path.relative(path.join(source,'src'),file).replaceAll('\\','/');
  if(relative.startsWith('../')) {
    const asset=path.relative(path.join(source,'public'),file).replaceAll('\\','/');
    if(!['sw.js','offline.html'].includes(asset))write('public/customer-app/'+asset,fs.readFileSync(file));
    continue;
  }
  if(relative.startsWith('app/')) {
    const route=relative.slice(4);
    if(['layout.tsx','globals.css','interaction.css','manifest.ts','icon.png','global-error.tsx'].includes(route)) {
      if(route.endsWith('.css'))write('src/customer-app/'+route,css(fs.readFileSync(file,'utf8')));
      continue;
    }
    if(!route.endsWith('.tsx'))continue;
    write('src/app/panel/'+route,script(file,fs.readFileSync(file,'utf8')));
  } else {
    const value=fs.readFileSync(file,'utf8');
    write('src/customer-app/'+relative,relative.endsWith('.css')?css(value):script(file,value));
  }
}
write('docs/customer-app-source-snapshot.json',JSON.stringify(snapshot,null,2)+'\n');
console.log(`Copied customer source and assets from ${inputs.length} read-only inputs into website /panel`);
