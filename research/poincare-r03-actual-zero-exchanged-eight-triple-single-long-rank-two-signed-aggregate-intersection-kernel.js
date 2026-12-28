// R661 exact aggregate signed zero-sum refinement on genuine E-zero two-active types.
const PA=[0,0,1],PB=[1,2,2],S=(a,b)=>(a+1)%3===b?1:-1;
const keys=[],cross=[];for(let a=0;a<4;a++)for(let b=a;b<4;b++){keys.push(a+":"+b);if(a!==b)cross.push(a+":"+b);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function local(){
 let M=new Map;
 for(let i=0;i<4;i++)for(let m=0;m<8;m++){
  let n=Array(10).fill(0),B=[0,0],z=Array(6).fill(0),V=[[],[],[]];
  for(let j=0;j<3;j++){let a=PA[j],b=PB[j],c=+(j>=3-i);if(m>>j&1)[a,b]=[b,a];let ep=(c?1:-1)*S(a,b);B[c]+=S(a,b);V[a].push([2*c,3-a-b,ep]);V[b].push([2*c+1,3-a-b,ep]);}
  for(let [a,b] of V){if(a[0]>b[0])[a,b]=[b,a];let k=a[0]+":"+b[0];n[keys.indexOf(k)]++;if(a[0]!==b[0])z[cross.indexOf(k)]+=S(a[1],b[1])*a[2]*b[2];}
  const sign=B.find(x=>x)<0?-1:1;B=B.map(x=>x*sign);z=z.map(x=>x*sign);const key=[i,...n].join(",");
  let old=M.get(key);if(old&&(old.B.join(",")!==B.join(",")||old.z.join(",")!==z.join(",")))throw Error("nonunique signed type");
  M.set(key,{i,n,B,z});
 }
 return [...M.values()].sort((a,b)=>[a.i,...a.n].join(",").localeCompare([b.i,...b.n].join(",")));
}
const T=local(),R=[];function rec(q){if(q.length===4){R.push(q);return;}for(let i=q.at(-1)??0;i<T.length;i++)rec(q.concat(i));}rec([]);
const nC=q=>[0,1,2,3].map(i=>q.filter(j=>T[j].i===i).length).join("");
const cache=new Map;
function kernel(q){let k=q.slice().sort((a,b)=>a-b).join(",");if(cache.has(k))return cache.get(k);
 let V=q.map(a=>[T[a].z[1],T[a].z[2],T[a].z[5]]),count=0;
 for(let m=0;m<256;m++){let z=[0,0,0];for(let i=0;i<8;i++)for(let j=0;j<3;j++)z[j]+=((m>>i&1)?-1:1)*V[i][j];if(z.every(x=>x===0))count++;}
 cache.set(k,count);return count;
}
console.log(JSON.stringify({pairs:keys,cross,types:T}));
for(let L of [8,10,12,14,16]){
 let X=R.filter(q=>q.reduce((s,j)=>s+T[j].i,0)===L/2);
 let pre=0,post=0,signs=0,types=new Set,pretypes=new Set,cs={};
 for(let a of X)for(let b of X){let q=a.concat(b);if(!q.some(j=>T[j].i%2)||!q.some(j=>!(T[j].i%2)))continue;
  let n=keys.map((_,k)=>q.reduce((s,j)=>s+T[j].n[k],0));
  if(n[0]<1||n[4]%2||n[1]<2||n[1]%2||n[7]<1||n[9]<1||n[8]%2||[2,3,5,6].some(i=>n[i]<2||n[i]%2))continue;
  let g=0;for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)g=gcd(g,T[q[i]].B[0]*T[q[j]].B[1]-T[q[i]].B[1]*T[q[j]].B[0]);if(g!==1)continue;
  pre++;let s=nC(a)+"|"+nC(b),k=q.slice().sort((a,b)=>a-b).join(",");pretypes.add(k);let h=kernel(q);
  (cs[s]??=[0,0,0])[0]++;if(!h)continue;post++;signs+=h;types.add(k);cs[s][1]++;cs[s][2]+=h;
 }
 console.log(JSON.stringify({L,pre,post,signs,pretypes:pretypes.size,types:types.size,split:Object.entries(cs).sort((a,b)=>a[0].localeCompare(b[0]))}));
}