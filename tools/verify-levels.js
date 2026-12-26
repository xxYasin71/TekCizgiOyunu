// Runs the game's own generator for all 5,000 levels.
const s=require('fs').readFileSync(__dirname+'/../app/src/main/assets/index.html','utf8');
const cut=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
const gen=new Function('const THEMES=[{}];'+cut('  function mulberry32','  function dateKey')+'return generateLevel;')();
const seen=new Set();
for(let l=1;l<=5000;l++){
  const d=gen(l),r=d.solution.map(p=>p.r*d.cols+p.c);
  if(new Set(r).size!==r.length)throw Error('repeat '+l);
  d.solution.forEach((p,i)=>{const q=d.solution[i-1];if(q&&!(r[i-1]===d.portalACell&&r[i]===d.portalBCell)&&Math.abs(p.r-q.r)+Math.abs(p.c-q.c)!==1)throw Error('jump '+l);});
  if(r[r.length-1]!==d.endCell)throw Error('end '+l);
  if(d.lockCell>=0&&r.indexOf(d.keyCell)>=r.indexOf(d.lockCell))throw Error('key/lock '+l);
  seen.add(d.cols+':'+r);
}
if(seen.size!==5000)throw Error('duplicates '+(5000-seen.size));
console.log('PASS 5000 unique solvable levels');
for(const [a,b] of [[1,10],[11,20],[21,100]]){let e=0,t=0,m=Date.now();for(let l=a;l<=b;l++){const d=gen(l);e+=d.effort;t+=d.solution.length;}const n=b-a+1;console.log(a+'-'+b,'tiles',(t/n)|0,'effort',(e/n)|0,'ms',((Date.now()-m)/n)|0);}
// Proof that mechanics matter.
const N={portal:0,lock:0,ice:0},miss={lock:0,ice:0};
for(let l=1;l<=5000;l++){
  const d=gen(l),C=d.cols,p=d.solution.map(x=>x.r*C+x.c),set=new Set(p);
  const adj=(a,b)=>Math.abs(a-b)===C||(Math.abs(a-b)===1&&(a/C|0)===(b/C|0));
  const valid=q=>q.length===p.length&&new Set(q).size===q.length&&q.every(v=>set.has(v))&&q[0]===p[0]&&q.at(-1)===p.at(-1)&&q.every((v,i)=>!i||adj(q[i-1],v)||(q[i-1]===d.portalACell&&v===d.portalBCell));
  const straight=(q,c)=>{const k=q.indexOf(c);return q[k]-q[k-1]===q[k+1]-q[k];};
  if(d.portalACell>=0){N.portal++;const seen=new Set([p[0]]),st=[p[0]];while(st.length){const u=st.pop();for(const v of set)if(!seen.has(v)&&adj(u,v)){seen.add(v);st.push(v);}}if(seen.size===set.size)throw Error('portal useless '+l);}
  if(d.lockCell>=0){N.lock++;const q=d.lockProof;if(!valid(q)||q.indexOf(d.keyCell)<q.indexOf(d.lockCell))throw Error('lock useless '+l);}else if(l>=6&&l%3===0)miss.lock++;
  if(d.iceCell>=0){N.ice++;const q=d.iceProof;if(!straight(p,d.iceCell)||!valid(q)||straight(q,d.iceCell))throw Error('ice useless '+l);}else if(l>=16&&l%4===0)miss.ice++;
}
console.log('PASS mechanics',N,'omitted',miss);
