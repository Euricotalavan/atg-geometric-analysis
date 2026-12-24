// Replay for the marked four-power quotient A5 profile test. Run with node.
const replay = () => {
const id=[0,1,2,3,4], key=p=>p.join('');
const mul=(p,q)=>q.map(i=>p[i]);
const inv=p=>id.map(i=>p.indexOf(i));
function perm(xs){
 if(!xs.length)return [[]];
 return xs.flatMap((x,i)=>perm(xs.slice(0,i).concat(xs.slice(i+1))).map(a=>[x,...a]));
}
const S=perm(id), even=p=>p.reduce((n,x,i)=>n+p.slice(i+1).filter(y=>y<x).length,0)%2===0;
const A=S.filter(even);
function subgroup(x,y){
 const seen=new Set([key(id)]), q=[id];
 for(let i=0;i<q.length;i++)for(const z of [x,y]){
  const u=mul(q[i],z), k=key(u); if(seen.has(k))continue;seen.add(k);q.push(u);
 }
 return q;
}
const powers=p=>{
 let a=[id]; for(let z=p;key(z)!==key(id);z=mul(z,p))a.push(z);return a;
};
const order=p=>powers(p).length;
const conj=(s,p)=>mul(mul(s,p),inv(s));
const pk=(x,y)=>key(x)+':'+key(y);
const orbit=(x,y)=>S.map(s=>pk(conj(s,x),conj(s,y)));
const cycle=p=>{
 const visited=new Set(),out=[];
 for(const i of id){
  if(visited.has(i))continue;
  const chain=[]; for(let u=i;!visited.has(u);u=p[u]){visited.add(u);chain.push(u+1);}
  if(chain.length>1)out.push('('+chain.join('')+')');
 }
 return out.join('')||'1';
};
const reps=[],seen=new Set(), count={}, allSubgroups=new Map();
let pairs=0;
for(const x of A)for(const y of A){
 const h=subgroup(x,y);
 const k=pk(x,y);
 if(h.length!==60){allSubgroups.set(h.map(key).sort().join('|'),h);continue;}
 pairs++;
 if(seen.has(k))continue;
 const o=new Set(orbit(x,y));
 if(o.size!==120)throw new Error('bad orbit');
 for(const z of o)seen.add(z);
 const p=powers(x),r=powers(y);
 reps.push({x:cycle(x),y:cycle(y),a:p.length,b:r.length,
  J:r.map(t=>order(mul(x,t))),K:p.map(t=>order(mul(t,y)))});
}
if(seen.size!==pairs||pairs!==2280||reps.length!==19)throw new Error('bad coverage');
for(const H of allSubgroups.values()){
 if(H.length===1)continue;
 const cs=new Set(H.flatMap(x=>H.map(y=>key(mul(mul(mul(x,y),inv(x)),inv(y))))));
 // A proper subgroup of A5 cannot be the nontrivial perfect image of an IHS group.
 const gens=[...cs].map(k=>[...k].map(Number)), visited=new Set([key(id)]), queue=[id];
 for(let i=0;i<queue.length;i++)for(const gen of gens){const u=mul(queue[i],gen),k=key(u);
  if(!visited.has(k)){visited.add(k);queue.push(u);}}
 if(queue.length>=H.length)throw new Error('unexpected proper perfect subgroup');
 count[H.length]=(count[H.length]||0)+1;
}
const cmp=(a,b)=>a.a-b.a||a.b-b.b||a.J.join('').localeCompare(b.J.join(''))||a.K.join('').localeCompare(b.K.join(''))||a.x.localeCompare(b.x)||a.y.localeCompare(b.y);
reps.sort(cmp);
return {pairs,reps,count};
};
console.log(JSON.stringify(replay(), null, 2));
