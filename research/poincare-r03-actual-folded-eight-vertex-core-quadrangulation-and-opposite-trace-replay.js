
const L=[0,2,4,6], R=[1,3,5,7], Ae=[[0,3],[2,1]], Eall=L.flatMap(a=>R.map(b=>[a,b]));
function perm(x){return x.length?x.flatMap((a,j)=>perm(x.filter((_,k)=>k!==j)).map(z=>[a,...z])):[[]]}
function rec(x,i,run,st=[]){if(i===x.length)return run(st);for(const a of x[i])rec(x,i+1,run,[...st,a]);}
let stats={g:0,planar:0,hist:{},ex:{}};
function check(eds,ex){
 let deg=Array(8).fill(4);deg[0]-=2;deg[1]-=2;deg[2]--;deg[3]--;deg[ex[0]]--;deg[ex[1]]--;
 const vs=Array.from({length:8},(_,i)=>i), inc=vs.map(v=>eds.flatMap(([a,b],i)=>a===v?[2*i]:b===v?[2*i+1]:[]));
 if(inc.some((x,i)=>x.length!==deg[i]))return;
 const near=(a,b)=>eds.findIndex(([x,y])=>x===a&&y===b);
 const ia=near(...Ae[0]),ib=near(...Ae[1]),ie=near(...ex);if(Math.min(ia,ib,ie)<0)return;
 stats.g++;
 const ed=eds.flat(),opp=vs.map(v=>inc[v].flatMap((d,i)=>i?[ed[d^1]]:[]));
 rec(inc.map(x=>perm(x.slice(1)).map(p=>[x[0],...p])),0,rots=>{
  let next=[],seen=new Set(),n=0;
  for(let r of rots)for(let j=0;j<r.length;j++)next[r[j]]=r[(j+1)%r.length];
  for(let d=0;d<ed.length;d++)if(!seen.has(d)){let s=d,len=0;do{seen.add(s);len++;s=next[s^1]}while(s!==d);if(len!==4)return;n++}
  if(n!==6)return;
  stats.planar++;
  const RR=rots.map(r=>r.slice());RR.push([31],[33]);
  const S=[...ed,...Ae[0],...Ae[1],...ex,0,8,1,9];
  for(const [idx,newd,tip] of [[ia,24,30],[ib,26,32],[ie,28,-1]]){
   const a=ed[2*idx],b=ed[2*idx+1],u=RR[a],v=RR[b];
   u.splice(u.indexOf(2*idx)+1,0,newd);v.splice(v.indexOf(2*idx+1),0,newd+1);
   if(tip>=0){const A=a<2?u:v, m=a<2?newd:newd+1, od=a<2?2*idx:2*idx+1;if(a<2)A.splice(A.indexOf(m),0,tip);else A.splice(A.indexOf(od),0,tip);}
  }
  const O=[];
  for(let r of RR){if(r.length===4)for(let j=0;j<4;j++)O[r[j]]=r[(j+2)%4];else if(r.length!==1)throw Error(r)}
  const used =new Set(),paths=[];
  for(const d0 of [31,...S.map((_,j)=>j)])if(!used.has(d0>>1)){
   let d=d0,x=[S[d]];while(d!==undefined&&!used.has(d>>1)){used.add(d>>1);x.push(S[d^1]);d=O[d^1];}
   paths.push(x);
  }
  const k=[paths[0].length-2,...paths.slice(1).map(x=>x.length-1).sort((a,b)=>a-b)].join(',');
  stats.hist[k]=(stats.hist[k]||0)+1;stats.ex[k]??={ex,eds,RR,paths};
 });
}
for(let i of [2,4])for(let j of [3,5])for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++)for(let d=c+1;d<16;d++)check(Eall.filter((_,j)=>![a,b,c,d].includes(j)),[i,j]);
console.log(JSON.stringify(stats));
