function scout(reps){
const H=(v,k,s)=>6*v+2*k+s,V=x=>x/6|0,K=x=>x%6>>1,S=x=>x&1;
const N=16,L=96,RM=new Int16Array(L),R0=new Int16Array(L),R2=new Int16Array(L);
for(let v=0;v<N;v++)for(let [cyc,R] of [[[0,2,4],R0],[[1,3,5],R2],[[1,4,3,0,5,2],RM]])for(let i=0;i<cyc.length;i++)R[6*v+cyc[i]]=6*v+cyc[(i+cyc.length-1)%cyc.length];
function faces(mate,pred,starts){let seen=new Uint8Array(L),F=[];for(let x of starts)if(!seen[x]){let f=[],d=x;do{if(seen[d])throw Error("orbit overlap");seen[d]=1;f.push(d);d=pred[mate[d]];if(mate[d]<0)throw Error("not closed")}while(d!==x);F.push(f)}return F}
function ds(n){let P=Int16Array.from({length:n},(_,i)=>i);function f(x){while(P[x]!==x){P[x]=P[P[x]];x=P[x]}return x}return {f,join(a,b){a=f(a);b=f(b);if(a!==b)P[b]=a}}}
function components(mate){let d=ds(3*N);for(let x=0;x<L;x++)if(mate[x]>=0&&x<mate[x]){let y=mate[x],v=V(x),w=V(y),k=K(x),l=K(y);d.join(3*v+(k+2)%3,3*w+(l+1)%3);d.join(3*v+(k+1)%3,3*w+(l+2)%3)}return d}
function corner(f,i,mate){let d=f[i],x=mate[f[(i+f.length-1)%f.length]];return 3*V(d)+3-K(d)-K(x)}
function hf(f,mate){return f.filter(x=>!S(x)).map(x=>Math.min(x,mate[x])).sort((a,b)=>a-b)}
function cross(A,B){return A.filter(x=>B.includes(x)).length}
function enmatch(mate,R,cb){if(!R.length){cb();return}let a=R[0];for(let i=1;i<R.length;i++){let b=R[i];mate[a]=b;mate[b]=a;enmatch(mate,R.filter((_,j)=>j&&j!==i),cb);mate[a]=mate[b]=-1}}
let out=[];
for(let [ri,R] of reps.entries()){
 let base=new Int16Array(L).fill(-1);for(let c=0;c<3;c++){let perm=[Array.from({length:8},(_,i)=>i),R.s,R.t][c];for(let i=0;i<8;i++){let u=H(i,c,0),v=H(perm[i]+8,(3-c)%3,0);base[u]=v;base[v]=u}}
 let F=faces(base,R0,Array.from({length:48},(_,i)=>2*i)),X=F.map(f=>f.map((d,i)=>H(V(d),3-K(d)-K(base[f[(i+f.length-1)%f.length]]),1)));
 let O=F.flatMap((f,i)=>f.length===8?[i]:[]);if(O.length!==2)throw Error("octs");
 let op=X[O[0]],oq=X[O[1]];
 let mate=base.slice();
let stats={total:0},archive=[],passes=[];
function checkQ(ids,which){
 let cnt=new Map;ids.forEach((x,i)=>{if(!cnt.has(x))cnt.set(x,[]);cnt.get(x).push(i)});let R=[...cnt.values()].filter(x=>x.length===2),U=[...cnt.values()].filter(x=>x.length===1),is12=which==="12";
 if(R.length!==2||U.length!==(is12?2:0))return 0;
 let n=is12?8:4,d=is12?6:4,T=new Int8Array(n).fill(-1),rho=Array.from({length:n},(_,i)=>i<d?(i+1)%d:d+(i-d+1)%(n-d||1));
 R.forEach(([a,b])=>{T[a]=b;T[b]=a});U.forEach(([a],i)=>{T[a]=d+i;T[d+i]=a});
 let seen=0,Q=[];for(let i=0;i<n;i++)if(!(seen>>i&1)){let q=[],x=i;do{seen|=1<<x;q.push(x);x=rho[T[x]]}while(x!==i);Q.push(q)}
 return Q.map(x=>x.length).sort((a,b)=>a-b).join(",")===(is12?"4,4":"4")?2:1;
}
function record(F,which,key,sector){
 let row=stats[which],R=[];
 for(let D of F.filter(x=>x.length===(which==="12"?12:8))){let T=sector(D),ids=T.ids,stage=checkQ(ids,which);
 if(stage>=1)row.self++;if(stage===2){row.Qcap++;passes.push([key,which,T.id]);}
 R.push([T.id,stage]);}
 R.sort((a,b)=>a[0].localeCompare(b[0]));archive.push([key,which,R]);
}
function classify(F,cross,key,sector){let roster=F.map(z=>z.length).sort((a,b)=>a-b).join(","),which={"4,4,4,4,4,12":"12","4,4,4,4,8,8":"88","4,4,4,6,6,8":"866"}[roster];stats.total++;
if(!which)return;let row=stats[which]??={roster:0,common:0,self:0,Qcap:0};row.roster++;if(!cross())return;row.common++;record(F,which,key(),sector);
}

function test(){let F=faces(mate,RM,[...op,...oq]);if(F.flat().length!==32)throw Error("rim count");
classify(F,()=>op.some(x=>oq.includes(mate[x])),()=>[...op,...oq].sort((a,b)=>a-b).map(x=>mate[x]>>1).join(","),D=>{
let id=D.map((d,i)=>{let b=mate[D[(i+D.length-1)%D.length]],k=d&1?K(d):K(b),j=3-K(d)-K(b);return 3*(3*V(d)+k)+j}).sort((a,b)=>a-b).join(",");
let ids=D.filter(x=>!S(x)).map(x=>Math.min(x,mate[x])>>1);return{id,ids}});
}
enmatch(mate,[...op,...oq],test);
archive.sort((a,b)=>a[0].localeCompare(b[0]));passes.sort((a,b)=>a[0].localeCompare(b[0])||a[2].localeCompare(b[2]));out.push({ri,base:[...base],F,X,O,stats,archive,passes});
}
return out};
return scout([{s:[1,0,3,2,5,4,7,6],t:[2,3,0,4,6,7,1,5]}]);