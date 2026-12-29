// R723 independent A22 octagonal-core physical-side test. Each complete middle rim is a two-edge-type connected cycle on actual (inside positive slot, selected other point).
function run(){
 const seeds=[{s:[1,0,3,2,5,4,7,6],t:[2,3,0,4,6,7,1,5]}];
 const vertex=x=>x/3|0,axis=x=>x%3,slot=(v,k)=>3*v+k,trans=(x,j,y)=>slot(vertex(y),(axis(y)+3-(j-axis(x)+3)%3)%3);
 const sides=x=>[(axis(x)+1)%3,(axis(x)+2)%3],z=(x,i)=>2*x+i,point=(x,i)=>slot(vertex(x),sides(x)[i]);
 function faceIsom(a,b){let maps=[];for(let r=0;r<16;r++)for(let sh=0;sh<3;sh++){let map=new Int8Array(16).fill(-1),phase=new Int8Array(16).fill(-1),inv=new Int8Array(16).fill(-1),q=[0],ok=true;map[0]=r;inv[r]=0;phase[0]=sh;for(let k=0;k<q.length&&ok;k++)for(let j=0;j<3;j++){let x=q[k],y=map[x],d=a[3*x+j],e=b[3*y+(j+phase[x])%3],w=vertex(d),u=vertex(e),p=(axis(e)-axis(d)+3)%3;if(map[w]===-1&&inv[u]===-1){map[w]=u;inv[u]=w;phase[w]=p;q.push(w)}else if(map[w]!==u||phase[w]!==p){ok=false;break}}if(ok&&q.length===16)maps.push({map:[...map],phase:[...phase]})}return maps}
 function contracted(m){let edges=[],E=Array.from({length:4},()=>[]);for(let v=0;v<4;v++)for(let j=0;j<m[v];j++){let e=edges.length;edges.push([v,(v+1)%4,j]);E[v].push(e)}
 let orders=E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),mat=new Int8Array(48).fill(-1);
 for(let v=0;v<4;v++)for(let j=0;j<4;j++){let a=4*v+j,b=4*v+(j+1)%4;mat[3*a+1]=3*b+2;mat[3*b+2]=3*a+1;let e=orders[v][j],w=(edges[e][0]===v?edges[e][1]:edges[e][0]),k=orders[w].indexOf(e);mat[3*a]=3*(4*w+k)}
 return mat}
 const direct=[contracted([3,1,3,1]),contracted([2,2,2,2])];
 function genLower({s,t}){let M=new Int8Array(48).fill(-1),A=[Array.from({length:8},(_,i)=>i),s,t];for(let c=0;c<3;c++)for(let i=0;i<8;i++){let a=slot(i,c),b=slot(A[c][i]+8,(3-c)%3);M[a]=b;M[b]=a}return M}
 function rings(M){let unseen=new Set(Array.from({length:48},(_,i)=>i)),F=[];while(unseen.size){let a=unseen.values().next().value,x=a,r=[];do{unseen.delete(x);let y=M[x];r.push({edge:x,node:slot(vertex(x),(axis(x)+2)%3)});x=slot(vertex(y),(axis(y)+2)%3)}while(x!==a);F.push(r)}return F}
 function pairs(mask,I,M,done){if(!mask){done();return}let i=31-Math.clz32(mask&-mask),rem=mask^(1<<i);for(let b=rem;b;b^=b&-b){let j=31-Math.clz32(b&-b);M[I[i]]=I[j];M[I[j]]=I[i];pairs(rem^(1<<j),I,M,done);M[I[i]]=M[I[j]]=-1}}
 function DS(n){let P=Int16Array.from({length:n},(_,i)=>i);function f(x){let p=x;while(P[p]!==p)p=P[p];while(P[x]!==x){let k=P[x];P[x]=p;x=k}return p}return {f,j(a,b){a=f(a);b=f(b);if(a!==b)P[b]=a}}}
 let out=[];
 for(let [ri,seed] of seeds.entries()){
 const lower=genLower(seed),Fs=rings(lower),O=Fs.filter(r=>r.length===8),oc=O.map(f=>f.map(x=>x.node)),I=oc.flat(),idx=new Map(I.map((x,i)=>[x,i]));
 if(O.length!==2||new Set(I).size!==16)throw Error("lower oct corners");
 // Genuine contraction constructor independently checks the representative oriented lower map (allow reversing all frame axes for reflection).
 let isos=faceIsom(direct[ri],lower).length;
 if(!isos){let rev=x=>slot(vertex(x),(3-axis(x))%3);let M=Int8Array.from({length:48},(_,x)=>rev(direct[ri][rev(x)]));isos=faceIsom(M,lower).length;}
 if(!isos)throw Error("contraction representative not verified");
 // Each corner half-face has two true double-ray side links. h0 side from (x,j) uses the third axis; transported singleton/moving axes reverse cyclic offsets.
 let h0=new Int8Array(32),hh=new Int8Array(32),m0=Array(32),ph=new Int8Array(32);
 for(let i=0;i<16;i++)for(let a=0;a<2;a++){
  let x=I[i],j=sides(x)[a],e=slot(vertex(x),3-axis(x)-j),w=lower[e],y=trans(e,axis(x),w),k=trans(e,j,w),l=idx.get(y),d=sides(y).indexOf(axis(k));if(l===undefined||d<0)throw Error("h0 side closure");
  h0[2*i+a]=2*l+d;m0[2*i+a]=Math.min(e,w);ph[2*i+a]=point(x,a)
 }
 if(h0.some((y,x)=>h0[y]!==x))throw Error("involution");

const M=new Int8Array(48).fill(-1);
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

let htable=Array.from({length:16},(_,i)=>Array.from({length:16},(_,l)=>sides(I[i]).map(j=>2*l+sides(I[l]).indexOf(axis(trans(I[i],j,I[l]))))));
function test(){let seen=new Uint8Array(32),F=[];
for(let i=0;i<16;i++){let h=htable[i][idx.get(M[I[i]])];hh[2*i]=h[0];hh[2*i+1]=h[1];}
for(let r=0;r<32;r++)if(!seen[r]){let q=[],x=r;do{q.push(x);seen[x]=1;x=h0[x];q.push(x);seen[x]=1;x=hh[x]}while(x!==r);F.push(q)}
classify(F,()=>oc[0].some(x=>oc[1].includes(M[x])),()=>I.slice().sort((a,b)=>a-b).map(x=>M[x]).join(","),D=>{
let id=D.map(x=>3*I[x>>1]+sides(I[x>>1])[x%2]).sort((a,b)=>a-b).join(","),ids=D.filter((x,i)=>!(i%2)).map(x=>m0[x]);return{id,ids}});
}
pairs(65535,I,M,test);archive.sort((a,b)=>a[0].localeCompare(b[0]));passes.sort((a,b)=>a[0].localeCompare(b[0])||a[2].localeCompare(b[2]));
out.push({ri,isos,lower:[...lower],F:Fs.map(f=>f.map(x=>x.edge)),O:oc,stats,archive,passes})
}
return out}
return run();