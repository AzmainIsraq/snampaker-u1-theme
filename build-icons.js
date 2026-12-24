const fs=require('fs');
const m=JSON.parse(fs.readFileSync('F:/dev/heilix_app/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/MaterialCommunityIcons.json','utf8'));
const src=['core','pages-main','pages-settings','pages-extra'].map(f=>fs.readFileSync('js/'+f+'.js','utf8')).join('\n');
const used=new Set(),miss=new Set();
for(const t of src.match(/['"`][a-z0-9]+(?:-[a-z0-9]+)*['"`]/g)||[]){const k=t.slice(1,-1);if(m[k])used.add(k)}
['lock','check','close','plus','minus','pencil','refresh','play','cog'].forEach(k=>m[k]&&used.add(k));
const o={};[...used].sort().forEach(k=>o[k]=m[k].toString(16).toUpperCase());
// names used via ic('x') that are single-word
for(const t of src.matchAll(/ic\(['"]([a-z0-9-]+)['"]\)|\bi:['"]([a-z0-9-]+)['"]/g)){const k=t[1]||t[2];if(m[k])o[k]=m[k].toString(16).toUpperCase();else miss.add(k)}
fs.writeFileSync('js/icons.js','const IC='+JSON.stringify(o)+';');
console.log(Object.keys(o).length,'icons; missing:',[...miss].join(' '));
