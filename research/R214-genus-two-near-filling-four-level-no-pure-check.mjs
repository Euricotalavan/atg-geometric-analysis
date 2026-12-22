// Genus-two ordinary four-level 6×6 support. Exact ES2023 finite dart replay.

const A=[[0,-1,0,-2,1,2], [1,2,3,-2,-3,-1]],
B=[[1,-1,2,-2,3,-3], [1,2,3,-1,-2,-3]];
function permutations(a){return a.length?a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
const ordered=(a)=>permutations(a.slice(1)).map(p=>[a[0],...p]);
function sets(n,k,a=[]){return !k?[a]:Array.from({length:n-(a.at(-1)??-1)-k},(_,i)=>i+(a.at(-1)??-1)+1).flatMap(x=>sets(n,k-1,[...a,x]));}
function invert(w){return w.toReversed().map(x=>-x);}
function reduce(w){let r=[];for(const x of w){if(!x)continue;if(r.at(-1)==-x)r.pop();else r.push(x);}return r;}
function solve(word,s=3){const p=word.findIndex(x=>Math.abs(x)===s);if(p<0||word.filter(x=>Math.abs(x)===s).length!==1)return null;const result=invert([...word.slice(p+1),...word.slice(0,p)]).filter(x=>x);return word[p]>0?result:invert(result);}
function sub(w,d){return w.flatMap(x=>Math.abs(x)!==3?[x]:x>0?d:invert(d));}
function mul(a,b){return b.map(x=>a[x]);}
function inv(a){return a.map((_,i)=>a.indexOf(i));}
function cycle(w){let p=[];w.forEach((x,i)=>p[x]=w[(i+1)%w.length]);return p;}
function cycles(a){let s=new Set(),r=0;for(let i of a)if(!s.has(i)){r++;do{s.add(i);i=a[i];}while(!s.has(i));}return r;}

function four(){
 const I=[0,1,2,3,4,5],out=[], counts={h:0,c:0,faces:0,words:0};
 for(const T of sets(6,3)) for(const t of ordered(T)) {
 // T is high/upper, complement H is low/lower.
 const q0=t.map(i=>A[1][i]),q1=t.map(i=>B[1][i]);
 if(new Set(q0.map(Math.abs)).size!==3||new Set(q1.map(Math.abs)).size!==3)continue;
 const da=solve(q0),db=solve(q1);
 const J=I.filter(i=>!T.includes(i)), hi=new Set(T);
 for(const h of ordered(J)){
 if(reduce(sub(h.toReversed().map(i=>A[1][i]),da)).length||reduce(sub(h.toReversed().map(i=>B[1][i]),db)).length)continue;
 counts.h++;
 const high=Object.assign(cycle(t),Object.fromEntries(h.map((x,i)=>[x,h[(i+1)%h.length]])));
 for(const m of permutations(I)){
 if(cycles(mul(m,high))!==1)continue;
 counts.c++;
 const flips=Array(24), rotInv=x=>x-(x%4)+((x+3)%4);
 function join(a,b){if(flips[a]!==undefined||flips[b]!==undefined)throw Error("duplicate");flips[a]=b;flips[b]=a;}
 for(const i of I){const z=high[i],w=m[i];
   join(i*4+(hi.has(i)?1:0),z*4+(hi.has(z)?2:3));
   join(i*4+(hi.has(i)?0:1),w*4+(hi.has(w)?3:2));
 }
 const seen=new Set(),fs=[];
 for(let i=0;i<24;i++)if(!seen.has(i)){
   let a=i,word=[],path=[],level=undefined;
   do{seen.add(a);const type=hi.has(a>>2)?1:0;
      const idx=[1,2,1,0][a%4]+type; // local index to the LEFT of outgoing ray a
      if(level!==undefined&&level!==idx)throw Error("invalid global side index");
      level=idx;path.push(a);
      const b=flips[a],n=rotInv(b);
      const j=b>>2,s=(b%2===0?1:-1);word.push(s*(j+1));a=n;
   }while(a!==i);
   fs.push({level,word,path});
 }
 if(fs.length!==4||new Set(fs.map(f=>f.level)).size!==4)continue;
 counts.faces++;
 if(fs.some(f=>[0,1].some(k=>reduce(sub(f.word.map(x=>Math.sign(x)*(k===0?A[1]:B[1])[Math.abs(x)-1]),k===0?da:db)).length)))continue;
 counts.words++;
 out.push({t,h,m,da,db,fs,flips});
 }
 }
 }
 return {counts,out};
}

function tags4(K){
 const F=[[],[]], hit=[];
 for(let k=0;k<2;k++){
   for(let f of K.fs){
     let cur=[];for(let i=0;i<f.path.length;i++){
       const a=f.path[i],e=Math.min(a,K.flips[a]);F[k][f.level]??={};F[k][f.level][e]=cur;
       const x=f.word[i],g=(k===0?A[1]:B[1])[Math.abs(x)-1]*Math.sign(x);
       cur=reduce([...cur,...sub([g],k===0?K.da:K.db)]);
     }
     if(cur.length)throw Error("wrong face reading");
   }
 }
 for(const p of [0,1,3]){
  const q=p===0?1:2, arr=Object.keys(F[0][p]).map(Number).filter(e=>F[0][q][e]!==undefined), data=arr.map(e=>F.map(f=>reduce([...f[q][e],...invert(f[p][e])])));
  for(const i of arr.keys())for(const j of arr.keys())if(i<j){const eq=data[i].map((w,k)=>w.join()===data[j][k].join());if(eq.some(Boolean))hit.push({p,edges:[arr[i],arr[j]],eq});}
 }
 return hit;
}

const {counts,out}=four();
if(JSON.stringify(counts)!=='{"h":4,"c":480,"faces":24,"words":8}')throw Error("wrong finite counts");
console.log(JSON.stringify(counts));
for(const K of out){
 const U=K.t.toSorted((a,b)=>a-b),L=K.h.toSorted((a,b)=>a-b);
 if(K.m.some((j,i)=>U.includes(j)===U.includes(i)))throw Error("missing opposite-index middle traversal");
 const edge=(i,mask)=>{const a=i*4+mask;return Math.min(a,K.flips[a]);};
 const groups=[U.map(i=>edge(i,0)),L.map(i=>edge(i,1))];
 const matches=tags4(K).filter(r=>r.p===1);
 const factors=groups.map(group=>[0,1].filter(k=>group.every((e,i)=>group.slice(i+1).every(f=>matches.some(r=>r.eq[k]&&!r.eq[1-k]&&r.edges.includes(e)&&r.edges.includes(f))))));
 if(factors[0].length!==1||factors[1].length!==1||factors[0][0]===factors[1][0])throw Error("bad opposite tag groups");
 console.log(JSON.stringify({upper:K.t,lower:K.h,m:K.m,upperTags:factors[0][0]===0?"A":"B",lowerTags:factors[1][0]===0?"A":"B"}));
}
