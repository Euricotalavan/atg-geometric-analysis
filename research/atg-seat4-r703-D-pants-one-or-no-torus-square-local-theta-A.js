// R703 genuinely independent D-pants all-three-cap domain: endpoint stubs, actual cap corner h1 pairing,
// direct local octant DSU, true Y relative handle rim words, free traversal cancellation.
function dsu(n){
 const p=Array.from({length:n},(_,i)=>i);
 function root(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x}
 return {root,join(a,b){p[root(a)]=root(b)}}
}
function assert(x,m){if(!x)throw Error(m)}
const mk=(v,k,s)=>6*v+2*k+s,lv=h=>h/6|0,lk=h=>h%6>>1,ls=h=>h&1;
const P=(v,i,k,s)=>18*v+6*i+2*k+s,V=x=>x/18|0,I=x=>x%18/6|0,K=x=>x%6>>1,S=x=>x&1,H=x=>mk(V(x),K(x),S(x));
const physOrder=[];
for(let v=0;v<6;v++)for(let i=0;i<3;i++){const j=(i+1)%3,k=(i+2)%3;physOrder.push(P(v,i,j,1),P(v,i,k,1),P(v,i,j,0),P(v,i,k,0))}
const prev=Array(108);
for(let z=0;z<physOrder.length;z+=4)for(let j=0;j<4;j++)prev[physOrder[z+j]]=physOrder[z+(j+3)%4];

function run(){
 const parts=[];for(let i=0;i<=3;i++)for(let j=0;j<=3;j++)for(let k=0;k<=3;k++)if(i+j+k===3)parts.push([i,j,k]);
 const mats=[];
 for(const x of parts)for(const y of parts)for(const z of parts){
  if(x.some((v,j)=>v+y[j]+z[j]!==3))continue;const M=[x,y,z],D=dsu(6);for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j])D.join(i,j+3);
  if([0,1,2,3,4,5].every(i=>D.root(i)===D.root(0)))mats.push(M)
 }
 const out={one:{cand:0,pass:0,stat:{},flags:"",rows:[]},none:{cand:0,pass:0,stat:{},flags:"",rows:[]}};
 function test(lane,context,T){
  const a=out[lane];a.cand++;
  const n=Math.max(...T)+1,adj=Array.from({length:n},()=>[]);
  for(let d=0;d<18;d+=2){adj[T[d]].push(T[d^1]);adj[T[d^1]].push(T[d])}
  const d0=adj[0],d1=adj[1],N0=new Set(d0),N1=new Set(d1),hset=new Set([...d0,...d1]);
  // Mandatory local exceptional theta neighbors, each genuine square with one or two T sides.
  let fail="";
  if([...hset].some(x=>x<2))fail="hex-loop-cross";else if(N0.size!==d0.length||N1.size!==d1.length)fail="repeat-neighbor";else if(hset.size>3)fail="four-plus-neighbors";
  else if([...hset].some(x=>adj[x].some(y=>y>=2)||new Set(adj[x]).size!==adj[x].length))fail="bad-square";
  else if(lane==="one"){
   const shared=[...N0].filter(x=>N1.has(x)),uns=[...N0].filter(x=>!N1.has(x));
   if(shared.length!==2||uns.length!==1||uns.some(x=>adj[x].length!==1))fail="one-pure";
  }else{
   const shared=[...N0].filter(x=>N1.has(x));
   if(shared.length<1||shared.length>2||shared.length===1&&hset.size!==3||shared.length===2&&hset.size!==2)fail="none-pure";
   else if(shared.length===1&&[...hset].filter(x=>!shared.includes(x)).some(x=>adj[x].length!==1))fail="none-mixed";
  }
  let rem=[];
  if(!fail){
   const D=dsu(n);for(let x=0;x<n;x++)if(x>=2&&!hset.has(x))for(const y of adj[x]){assert(y>=2&&!hset.has(y),"remaining components separate");D.join(x,y)}
   const C=new Map;for(let x=2;x<n;x++)if(!hset.has(x)){let r=D.root(x);if(!C.has(r))C.set(r,[]);C.get(r).push(x)}
   rem=[...C.values()].map(v=>[v.every(x=>adj[x].length===2)?"C":"P",v.length]);
   if(rem.some(([c,n])=>c==="C"?n!==1&&n!==4:n>4))fail="normal-cycle-path";
  }
  let p=fail||"pass";a.stat[p]=(a.stat[p]||0)+1;a.flags+="012345678"[["hex-loop-cross","repeat-neighbor","four-plus-neighbors","bad-square","one-pure","none-pure","none-mixed","normal-cycle-path","pass"].indexOf(p)];if(!fail){a.pass++;a.rows.push([context,d0,d1,rem,adj])}
 }
 for(let mi=0;mi<mats.length;mi++){
 const M=mats[mi],st=Array.from({length:6},()=>[]),at=[],op=[];
 let j=0;for(let i=0;i<3;i++)for(let k=0;k<3;k++)for(let x=0;x<M[i][k];x++){st[i].push(2*j);st[k+3].push(2*j+1);at[2*j]=i;at[2*j+1]=k+3;op[2*j]=2*j+1;op[2*j+1]=2*j;j++}
 for(let rot=0;rot<64;rot++){
  const seen=new Set,faces=[];for(let d=0;d<18;d++)if(!seen.has(d)){let f=[],z=d;while(!seen.has(z)){seen.add(z);f.push(z);let b=op[z],v=at[b];z=st[v][(st[v].indexOf(b)+(rot>>v&1?2:1))%3]}faces.push(f)}
  if(faces.map(f=>f.length).sort((a,b)=>a-b).join()!=="4,4,10")continue;
  const F=faces.find(f=>f.length===10),sq=faces.filter(f=>f.length===4),fo=[0,1,5,6,7,1,0,2,3,4],g=[0,2,3,4],h=[1,5,6,7];
  // One T small cap, WLOG tile 0 loop (interchange hexagon names is harmless).
  for(let sw=0;sw<2;sw++)for(let fd of [1,-1])for(let fp=0;fp<10;fp++)for(let gd of [1,-1])for(let gp=0;gp<4;gp++){
   let T=Array(18);for(let i=0;i<10;i++)T[F[(fp+fd*i+10)%10]]=fo[i];
   for(let i=0;i<4;i++){T[sq[sw][(gp+gd*i+4)%4]]=g[i];T[sq[1-sw][i]]=8+i}
   test("one",[mi,rot,sw,fd,fp,gd,gp],T)
  }
  // Neither small cap T, the two T squares must pair by one normal belt.
  for(let fd of [1,-1])for(let fp=0;fp<10;fp++)for(let dir of [1,-1])for(let phase=0;phase<4;phase++){
   const T=Array(18);for(let i=0;i<10;i++)T[F[(fp+fd*i+10)%10]]=fo[i];
   for(let i=0;i<4;i++)T[sq[0][i]]=T[sq[1][(phase+dir*i+4)%4]]=8+i;
   test("none",[mi,rot,fd,fp,dir,phase],T)
  }
 }
 }
 return out
}
return run();