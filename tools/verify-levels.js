#!/usr/bin/env node
// Deterministic verification of all 5,000 Pathoria level seeds.
function mulberry32(a) {
    return function() {
      let x = a += 0x6D2B79F5;
      x = Math.imul(x ^ (x >>> 15), x | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  function generateWindingPath(rows, cols, target, rng) {
    const count=rows*cols; let best=[];
    const around=i=>{const r=Math.floor(i/cols),c=i%cols,a=[];if(r)a.push(i-cols);if(r+1<rows)a.push(i+cols);if(c)a.push(i-1);if(c+1<cols)a.push(i+1);return a;};
    for(let attempt=0;attempt<8;attempt++){
      const tree=Array.from({length:count},()=>[]),seen=new Uint8Array(count),root=Math.floor(rng()*count),stack=[root];seen[root]=1;
      while(stack.length){const u=stack[stack.length-1],opts=around(u).filter(v=>!seen[v]).sort(()=>rng()-.5);if(!opts.length){stack.pop();continue;}const v=opts[0];seen[v]=1;tree[u].push(v);tree[v].push(u);stack.push(v);}
      function farthest(start){const dist=new Int16Array(count).fill(-1),parent=new Int16Array(count).fill(-1),q=[start];dist[start]=0;let far=start;for(let h=0;h<q.length;h++){const u=q[h];if(dist[u]>dist[far])far=u;for(const v of tree[u])if(dist[v]<0){dist[v]=dist[u]+1;parent[v]=u;q.push(v);}}return {far,parent};}
      const one=farthest(root),two=farthest(one.far),route=[];let cur=two.far;while(cur!==-1){route.push(cur);if(cur===one.far)break;cur=two.parent[cur];}route.reverse();if(route.length>best.length)best=route;
      if(best.length>=target)break;
    }
    const use=Math.min(target,best.length),slack=best.length-use,offset=slack?Math.floor(rng()*(slack+1)):0,chosen=best.slice(offset,offset+use);
    if(rng()<0.5)chosen.reverse();return chosen;
  }

const signatures=new Set(); let minTiles=Infinity,maxTiles=0,minTurnRatio=1,emptyTotal=0;
for(let level=1;level<=5000;level++){
  const rng=mulberry32(level*9973+1337); let rows=12,cols=12;
  if(level===1){rows=5;cols=6;} else if(level<=5){rows=9;cols=9;} else if(level%211===0){rows=12;cols=12;} else if(level%37===0){rows=11;cols=11;}
  const target=level===1?18:Math.min(70,30+Math.floor(Math.min(level,2500)/55)+Math.floor(rng()*11));
  const route=generateWindingPath(rows,cols,Math.min(target,rows*cols-8),rng);
  if(route.length<18||route.length>70) throw new Error('Invalid tile count at level '+level);
  const signature=rows+'x'+cols+':'+route.join(',');
  if(signatures.has(signature)) throw new Error('Duplicate route at level '+level); signatures.add(signature);
  const used=new Set(route); if(used.size!==route.length) throw new Error('Repeated tile at level '+level);
  for(let i=1;i<route.length;i++){const d=Math.abs(route[i]-route[i-1]);if(!(d===1||d===cols)||d===1&&Math.floor(route[i]/cols)!==Math.floor(route[i-1]/cols))throw new Error('Non-adjacent move at level '+level);}
  let turns=0;for(let i=2;i<route.length;i++)if(route[i]-route[i-1]!==route[i-1]-route[i-2])turns++;
  minTurnRatio=Math.min(minTurnRatio,turns/Math.max(1,route.length-2));
  minTiles=Math.min(minTiles,route.length);maxTiles=Math.max(maxTiles,route.length);emptyTotal+=rows*cols-route.length;
}
console.log('PASS: 5,000 unique, solvable routes');
console.log({levels:signatures.size,minTiles,maxTiles,minTurnRatio:+minTurnRatio.toFixed(3),averageEmptyCells:+(emptyTotal/5000).toFixed(1)});
