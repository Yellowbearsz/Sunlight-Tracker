import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const src=readFileSync('site/index.html','utf8');
const line=src.split('const CONFIG=/*CONFIG*/')[1]?.split(';')[0];
const config=JSON.parse(line||'null');
if(!config || !/^AIza[0-9A-Za-z_-]{35}$/.test(config.key) ||
   config.url!=='https://sunlight-tracker-46bcd-default-rtdb.firebaseio.com'){
  throw Error('Expected the Firebase Web configuration for sunlight-tracker-46bcd');
}
mkdirSync('dist',{recursive:true});
writeFileSync('dist/index.html',src);
console.log('Built Sunlight Tracker for sunlight-tracker-46bcd');
