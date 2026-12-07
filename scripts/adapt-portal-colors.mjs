import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
const directory = path.resolve(import.meta.dirname,'../src/customer-app');
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?files(path.join(dir,entry.name)):[path.join(dir,entry.name)]);}
function rgb(value){const raw=value.slice(1);if(![3,4,6,8].includes(raw.length))return null;const h=raw.length<5?[...raw].map(c=>c+c).join(''):raw;return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),h.length===8?parseInt(h.slice(6,8),16)/255:1];}
function material(r,g,b,alpha,kind){
 const bright=(r*.2126+g*.7152+b*.0722)/255, neutral=Math.max(r,g,b)-Math.min(r,g,b)<65;
 let result;
 if(kind==='surface'&&bright>.72&&neutral)result=[16,35,59];
 if(kind==='border'&&bright>.55&&neutral)result=[51,75,105];
 if(kind==='text'&&bright<.6){result=r>g*1.35&&r>b*1.3?[255,183,130]:g>r*1.4?[141,219,192]:[208,223,244];}
 if(!result)return null;
 return alpha<1?`rgba(${result.join(',')},${alpha})`:'#'+result.map(c=>c.toString(16).padStart(2,'0')).join('');
}
for(const file of files(directory).filter(file=>file.endsWith('.css')&&!file.endsWith('portal.css')&&!file.endsWith('leaflet-scoped.css'))){
 const tree=postcss.parse(fs.readFileSync(file,'utf8'));
 tree.walkDecls(decl=>{
  const property=decl.prop;
  const kind=property==='color'||property.startsWith('--')&&/(?:ink|text|muted)/.test(property)?'text':/^(?:background|background-color|background-image)$/.test(property)||property.startsWith('--')&&/(?:paper|canvas|surface|background|bg)/.test(property)?'surface':property.startsWith('border')||property.startsWith('--')&&/(?:line|border)/.test(property)?'border':null;
  if(!kind)return;
  decl.value=decl.value.replace(/#[\da-f]{3,8}\b/gi,value=>{const c=rgb(value);return c?material(...c,kind)||value:value;}).replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/g,(value,r,g,b,a)=>material(+r,+g,+b,a===undefined?1:+a,kind)||value);
 });
 fs.writeFileSync(file,tree.toString());
}
