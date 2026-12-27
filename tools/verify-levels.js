// Usage: node verify-levels.js [from step]  (checks every step-th level)
const fs=require('fs'),s=fs.readFileSync(__dirname+'/../app/src/main/assets/index.html','utf8');
const cut=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
const {gen,other}=new Function('const THEMES=[{}];'+cut('  function mulberry32','  function dateKey')+'return {gen:generateLevel,other:otherSolution};')();
const from=+process.argv[2]||1,step=+process.argv[3]||1,sig=[];let n=0,noLock=0,walls=0,ice=0,slow=0;
for(let l=from;l<=5000;l+=step){
  const t=Date.now(),d=gen(l);slow=Math.max(slow,Date.now()-t);
  const p=d.solution.map(x=>x.r*d.cols+x.c);
  if(other(p,d.check,3e6)!==null)throw Error('not proven unique '+l);
  if(l>=6&&l%3===0){if(d.lockCell<0)noLock++;else if(!other(p,{...d.check,K:-1,L:-1},3e6))throw Error('lock useless '+l);}
  n++;walls+=d.walls.size;ice+=d.ice.reduce((a,b)=>a+b);sig.push(d.cols+':'+p);
}
fs.writeFileSync('/tmp/sig'+from,sig.join('\n'));
console.log('PASS',n,'unique-solution levels; avg walls',(walls/n).toFixed(1),'ice',(ice/n).toFixed(1),'lock omitted',noLock,'slowest ms',slow);
