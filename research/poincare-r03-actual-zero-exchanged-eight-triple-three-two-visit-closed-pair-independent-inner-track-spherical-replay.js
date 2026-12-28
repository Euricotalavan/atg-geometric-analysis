// R660 independent E-zero t8 C2^3 genuine inner-disk physical track audit B.
const sg=(a,b)=>(a+1)%3===b?1:-1;
function independentChart(w,signMask,m0,m1){
 const T=16,visit=[Array(18).fill(-1),Array(18).fill(-1)],rot=Array.from({length:T},()=>[]),targetState=[];
 // Independent physical point chart, first ordered pair in each full target fixed 0->1.
 for(let y=0;y<6;y++)for(let j=0;j<18;j++)if(w[j]===y)visit[1][j]=y;
 for(let i=0;i<2;i++){
  let m=i?m1:m0,det=m>>3,x=m%8,abc=[[0,1],[(x&1)?1:0,(x&1)?2:2],[(x&1)?0:1,2]];
  if(x&2)abc[1].reverse();if(x&4)abc[2].reverse();
  if(Math.abs(abc.reduce((s,[a,b])=>s+sg(a,b),0))===3)return null;
  let y=6+i,q=w.flatMap((z,j)=>z===y?[j]:[]);
  for(let j=0;j<3;j++){let [a,b]=abc[j];visit[0][q[j]]=6+3*i+a;visit[1][q[j]]=6+3*i+b;}
  targetState.push({abc,q,det});
 }
 // Build true track vertex sequences independently, then incidence records per physical vertex.
 const tracks=[{role:1,q:Array.from({length:18},(_,i)=>i),v:[12,...visit[1],13],cyclic:false},
               {role:0,q:[6,7,8,9,10,11],v:[14,...visit[0].slice(6,12),15],cyclic:false},
               {role:2,q:[],v:[14,15],cyclic:true}];
 let edges=[],ix=new Map;function key(r,i,dir){return [r,i,dir].join(",");}
 for(let tr of tracks){let n=tr.v.length;
  for(let j=0;j<n-(tr.cyclic?0:1);j++){
   let a=tr.v[j],b=tr.v[(j+1)%n],d=2*edges.length;edges.push([a,b]);rot[a].push(d);rot[b].push(d+1);
   ix.set(key(tr.role,j,1),d);ix.set(key(tr.role,(j+1)%n,0),d+1);
  }
 }
 if(edges.length!==28)throw Error("edges");
 const dart=(role,q,dir)=>ix.get(key(role,role===1?q+1:q-5,dir));
 let F=Array(edges.length*2).fill(-1);
 function set(v,order){if(order.length!==rot[v].length||order.some(d=>!rot[v].includes(d)))throw Error("actual port");for(let j=0;j<order.length;j++)F[order[j]^1]=order[(j+1)%order.length];}
 set(12,rot[12]);set(13,rot[13]);
 set(14,[ix.get(key(2,0,1)),ix.get(key(0,0,1)),ix.get(key(2,0,0))]);
 set(15,[ix.get(key(2,1,1)),ix.get(key(0,7,0)),ix.get(key(2,1,0))]);
 for(let y=0;y<6;y++){let [a,b]=w.flatMap((z,j)=>z===y?[j]:[]),u=[dart(1,a,1),dart(1,b,1),dart(1,a,0),dart(1,b,0)];if(signMask>>y&1)u.reverse();set(y,u);}
 for(let i=0;i<2;i++){let {abc,q,det}=targetState[i],r=[[],[],[]];
  for(let j=0;j<3;j++){let [a,b]=abc[j],n=3-a-b,sign=-sg(a,b);r[a].push([dart(0,q[j],1),dart(0,q[j],0),n,sign]);r[b].push([dart(1,q[j],1),dart(1,q[j],0),n,sign]);}
  for(let v=0;v<3;v++){let [a,b]=r[v],positive=sg(a[2],b[2])*a[3]*b[3]*(det?-1:1)>0;
   set(6+3*i+v,positive?[a[0],b[0],a[1],b[1]]:[a[0],b[1],a[1],b[0]]);
  }
 }
 if(F.some(x=>x<0))throw Error("face successor");
 let comp=Array.from({length:T},(_,i)=>i),find=x=>{while(comp[x]!==x)x=comp[x];return x;};
 for(let [a,b] of edges)comp[find(a)]=find(b);if(comp.some((_,i)=>find(i)!==find(0)))return {connected:false};
 let seen=Array(F.length).fill(false),nf=0;for(let d=0;d<F.length;d++)if(!seen[d]){nf++;let x=d;do{if(seen[x])throw Error("bad permutation");seen[x]=true;x=F[x];}while(x!==d);}
 return {connected:true,sphere:T-edges.length+nf===2,nf};
}
function wordsB(){
 let r=[];
 function perm(L,p){if(!L.length){if(p.every((v,i)=>v!==i+1&&Math.abs(v-(i+1))>1&&p[v-1]===i+1)){
  let m=[];for(let i=0;i<6;i++)if(i+1<p[i])m.push([i+1,p[i]]);
  // Assign actual labels directly to each mirrored physical pair of depth crossings.
  let w=Array(18).fill(-1);for(let k=0;k<m.length;k++){let [a,b]=m[k];w[a-1]=2*k;w[18-a]=2*k+1;for(let u of [b-1,18-b])w[u]=(u%2===(a-1)%2)?2*k:2*k+1;}
  for(let j=6;j<12;j++)w[j]=6+j%2;r.push({m,w});
 }return;}for(let x of L)perm(L.filter(y=>y!==x),[...p,x]);}
 perm([1,2,3,4,5,6],[]);return r;
}
function runB(){let T=[];for(let {m,w} of wordsB()){let n=0,conn=0,sphere=0,hist={};for(let a=0;a<64;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
 let R=independentChart(w,a,b,c);if(!R)continue;n++;if(!R.connected)continue;conn++;hist[R.nf]=(hist[R.nf]||0)+1;if(R.sphere)sphere++;
 }T.push({m,w,n,conn,sphere,hist});}return T;}

const R=runB();
for(const row of R)console.log(JSON.stringify(row));
console.log(JSON.stringify({profiles:R.length,charts:R.reduce((a,r)=>a+r.n,0),connected:R.reduce((a,r)=>a+r.conn,0),sphere:R.reduce((a,r)=>a+r.sphere,0)}));
