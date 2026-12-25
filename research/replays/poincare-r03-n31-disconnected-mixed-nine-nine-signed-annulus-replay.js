// N31 genuine mixed 9/9 singleton bigon: marked local endpoint arithmetic only.
// Reuses the N30 exact signed-annulus contour, with each genuine retained budget.
// Exact N30 disconnected mixed width-nine singleton, local physical endpoint gate.
// The orbit and endpoint adapter is from the prior N29 singleton-bigon replay.
function orbit(ord){
 const next=[],rev=[],paths=[];
 const a=[0,1,2],b=ord;
 for(let i=0;i<3;i++){
  const cyc=i===2?[0,3,2,1]:[0,1,2,3];
  for(let j=0;j<4;j++)next[4*i+cyc[j]]=4*i+cyc[(j+1)%4];
  for(let F=0;F<2;F++){
   const order=F?a:b, k=F?0:1;
   const x=4*order[i]+k, y=4*order[(i+1)%3]+k+2;
   rev[x]=y;rev[y]=x;
  }
 }
 const seen=new Set();
 for(let i=0;i<12;i++)if(!seen.has(i)){
  let u=i, path=[];do{seen.add(u);path.push(u);u=next[rev[u]]}while(u!==i);paths.push(path);
 }
 return {paths,rev};
}
const cWords=[];
for(const w of [[1,2,-1,-2],[1,-2,-1,2]])for(let r=0;r<4;r++)cWords.push(w.slice(r).concat(w.slice(0,r)));
function chart(ord,ci,wa,wb,da,db){
 const {paths,rev}=orbit(ord),c=paths.filter(p=>p.length===2)[ci], d=paths.filter(p=>p.length===2)[1-ci],e=paths.find(p=>p.length===8);
 const strips=Array.from({length:12},()=>[]);
 for(let F=0;F<2;F++){
  const k=F?0:1, cw=F?wb:wa, dw=F?db:da, E=(dw.length===1)?[3-dw[0]]:[];
  for(const [bd,word] of [[c,cw],[d,dw]]){
   const x=bd.find(x=>x%2===k%2);
   const f=x%4===k?x:rev[x];
   strips[f]=word;
   strips[rev[f]]=word.slice().reverse();
  }
  const f=[k,4+k,8+k].find(f=>!strips[f].length);
  strips[f]=E;strips[rev[f]]=E.slice().reverse();
 }
 const er=[],dr=[],cr=[];
 const ann=Array.from({length:4},()=>({F:[],T:[]}));
 for(const [D,lis] of [[e,er],[d,dr],[c,cr]]){
  for(let x of D){
   const k=x%2,F=k?0:1;
   for(let s of strips[x]){
    const name=2*F+Math.abs(s)-1, face=x%4<2?'right':'left', sign=s>0?1:-1;
    const tail=(face==='left')===(sign===1);
    const seg=c.includes(x)||c.includes(rev[x])?'F':'T';
    const u={name,seg,tail,bd:D===e?'e':D===d?'d':'c',n:lis.length};
    lis.push(u);if(D!==c)ann[name][u.seg].push(u);
   }
  }
 }
 const arc=ann.map(({F,T})=>{
  if(F.length!==2||T.length!==2)throw Error("actual two outside segments");
  const piece=[];
  for(const [from,to] of [[F,T],[T,F]]){
   const start=from.find(u=>!u.tail), end=to.find(u=>u.tail);
   if(!start||!end)throw Error("orientation");
   piece.push({start,end,isReturn:start.bd===end.bd});
  }
  return piece;
 });
 const spans=arc.map(p=>p.filter(s=>!s.isReturn));
 const ret=arc.map(p=>p.filter(s=>s.isReturn));
 function inside(start,end,i){const m=er.length;return (i-start+m)%m>0&&(i-start+m)%m<(end-start+m)%m}
 for(let k=0;k<4;k++){
  const own=spans.slice(k<2?0:2,k<2?2:4).flat().map(s=>[s.start,s.end].find(x=>x.bd==='e').n);
  if(!own.length)throw Error("no actual spanning end");
  for(let s of ret[k]){
   if(s.start.bd!=='e'||s.end.bd!=='e')throw Error("return type");
   let l=s.start.n,r=s.end.n, a=own.some(i=>inside(l,r,i)),b=own.some(i=>inside(r,l,i));
   if(a&&b)return null;
   s.side=a?[r,l]:[l,r];
  }
 }
 function lower(S,T){ // no spans/spans or signed data in this simple lower
  if(S.isReturn){
   const I=x=>x.bd==='e'&&inside(...S.side,x.n);
   return Number(I(T.start)!==I(T.end));
  }
  if(T.isReturn)return lower(T,S);
  return 0;
 }
 for(let F=0;F<2;F++){
  const ps=arc.slice(2*F,2*F+2).flat();
  for(let i=0;i<ps.length;i++)for(let j=0;j<i;j++)if(lower(ps[i],ps[j]))return null;
 }
 const mini=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>arc[i].reduce((s,p)=>s+arc[j+2].reduce((t,q)=>t+lower(p,q),0),0)));
 return {mini,spans,arc,inside};
}

const all=[];
function work(R){
 const S=x=>Array.from({length:x+1},(_,i)=>-x+2*i),
   A=S(R[0][0]), B=S(R[0][1]), D=S(R[1][0]), F=S(R[1][1]), Ms=[];
 for(const a of A)for(const b of B)for(const d of D)for(const e of F)
  if(Math.abs(a*(e-1)-b*(d-1)+d-e)===1)Ms.push([a,b,d,e]);
 if(!Ms.length)return [R,0,[]];
const det=(u,v)=>u[0]*v[1]-u[1]*v[0];
const uOf=t=>t.length===2?[1,-1]:t[0]===1?[0,1]:[1,0];
const tags=[[1],[2],[1,2],[2,1]], out=[];


for(const ord of [[0,1,2],[0,2,1]])for(let ci=0;ci<2;ci++){
 const tally=Array.from({length:3},()=>[0,0,0,0,0,[]]);
 for(const wa of cWords)for(const wb of cWords)for(const da of tags)for(const db of tags){
  const d=da.length+db.length-2,z=tally[d];z[0]++;
  const r=chart(ord,ci,wa,wb,da,db);if(!r)continue;
  z[1]++;
  const {mini,spans,arc,inside}=r;
  const sp=spans.map(x=>x[0]);
  const E=s=>[s.start,s.end].find(x=>x.bd==='e').n;
  const D=s=>[s.start,s.end].find(x=>x.bd==='d').n;
  const lt=(x,y)=>x<y?1:0, gt=(x,y)=>x>y?1:0;
  const sh=(s,r)=>gt(D(s),D(r))-lt(E(s),E(r));
  const ra=sp[0]??sp[1],rb=sp[2]??sp[3];
  const H=Math.max(...R.flat())+1;
  for(let h=-H;h<=H;h++){
   const twist=sp.map((s,i)=>s?(i<2?sh(s,ra):h+sh(s,rb)):null);
   const zSpan=(S,T)=>{
    const i=sp.indexOf(S),j=sp.indexOf(T);
    return -gt(D(T),D(S))+lt(E(T),E(S))+twist[j]-twist[i];
   };
   const cap=R.map((row,i)=>row.map((x,j)=>
      x-mini[i][j]-(sp[i]&&sp[j+2]?Math.abs(zSpan(sp[i],sp[j+2])):0))).flat();
   if(cap.some(x=>x<0))continue;
   z[2]++;
   const u=uOf(da), w=uOf(db);
   const algebraic=(S,T)=>{
    if(S.isReturn){
      const I=x=>Number(x.bd==='e'&&inside(...S.side,x.n));
      return (S.start.n===S.side[1]?1:-1)*(I(T.end)-I(T.start));
    }
    if(T.isReturn)return -algebraic(T,S);
    return (S.start.bd===T.start.bd?-1:1)*zSpan(S,T);
   };
   const K=[];
   for(let i=0;i<2;i++)for(let j=2;j<4;j++)
      K.push(arc[i].reduce((s,a)=>s+arc[j].reduce((u,b)=>u+algebraic(a,b),0),0));
   for(const m of Ms){
    const C=m.map((v,i)=>-v+K[i]);
    if(C.some((v,i)=>Math.abs(v)>cap[i]))continue;
    const [a,b,c,d0]=C;
    if(Math.abs(a*d0-b*c)!==1)continue;
    z[3]++;
    const v=[-c*w[0]-d0*w[1],a*w[0]+b*w[1]], p=Math.abs(det(u,v));
    if(!p||!(p%2))continue;
    z[4]++;
    if(!z[5].includes(p))z[5].push(p);
   }
  }
 }
 out.push([ord.join(''),ci,tally.map(z=>[...z.slice(0,5),z[5].sort((a,b)=>a-b)])]);
}
 return [R,Ms.length,[...new Set(out.flatMap(x=>x[2].flatMap(y=>y[5])))].sort((a,b)=>a-b)];
}
for(let a=0;a<=4;a++)for(let b=0;b<=4-a;b++)for(let c=0;c<=4-a-b;c++){
const d=4-a-b-c;all.push(work([[3+a,3+b],[3+c,3+d]]));}
const occupied=all.filter(x=>x[1]).map(([R,n,p])=>[R.flat().join(""),n,p]);
const expected=[
 ["3445",77,[1,3,5]],["3463",71,[1,3,5]],["3643",71,[1,3,5]],
 ["4336",71,[1,3,5]],["4354",77,[1,3,5]],["4534",77,[1,3,5]],
 ["5443",77,[1,3,5]],["6334",71,[1,3,5]]
];
if(all.length!==35||all.reduce((n,x)=>n+x[1],0)!==592||
 JSON.stringify(occupied)!==JSON.stringify(expected))throw Error(JSON.stringify(occupied));
return {boxes:all.length,normalizedSignedBlocks:592,occupied};