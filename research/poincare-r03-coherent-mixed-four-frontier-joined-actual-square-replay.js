
// Requires the prior modulo-two and integral replay source strings.
const inv=w=>[...w].reverse().map(x=>-x),pow=(x,k)=>Array(Math.abs(k)).fill(k<0?-x:x);
const lv=w=>w.reduce((v,x)=>v^(1<<(Math.abs(x)-1)),0);
const matching=new Function(source.split("const totals=")[0]+"return rows.filter(r=>r.ranks.includes(5-r.b));")();
let receipt;new Function("source","console",phaseSource)(source,{log:x=>receipt=JSON.parse(x)});
function tensor(w,free){
 let p=0;const q=free.map(()=>0);for(const x of w){const v=1<<free.indexOf(Math.abs(x)),l=x<0?p^v:p;for(let j=0;j<free.length;j++)if(l>>j&1)q[j]^=v;p^=v;}if(p)throw Error("old odd");
 const dot=(x,y)=>x&&y?((x&y).toString(2).split("1").length-1)%2:0;
 const T=[...Array(1<<free.length).keys()].filter(x=>q.every((v,i)=>dot(v,x)===(v>>i&1)));
 return T.length===1?T[0]:null;
}
function chain(w,f,t,p){
 const a=Array(f.length*2).fill(0),start=p;for(const x of w){const i=f.indexOf(Math.abs(x)),b=(t>>i)&1;if(x<0)p^=b;a[2*i+p]+=x>0?1:-1;if(x>0)p^=b;}
 if(p!==start)throw Error("odd");
 return a;
}
function det3(a,b,c,i,j,k){return a[i]*(b[j]*c[k]-b[k]*c[j])-b[i]*(a[j]*c[k]-a[k]*c[j])+c[i]*(a[j]*b[k]-a[k]*b[j]);}
function det2(a,b,i,j){return a[i]*b[j]-a[j]*b[i];}
function coeff(x,y,u){const a=(y-x)/2,b=x-a*u;if(!Number.isInteger(a))throw Error("noninteger");return [a,b];}
function uniq(v){const o=new Set(v.filter(a=>a.some(Boolean)).map(([a,b])=>a>=0&&(a||b>=0)?[a,b].join(","):[-a,-b].join(",")));return [...o].sort();}


const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);
function visible(r,u){
 const rr=r.rel.map((w,i)=>({w:[...w],i})),free=[1,2,3,4,5],D=[...r.one,...pow(1,u),...r.two,...pow(1,u+r.del)];let J=[...r.j];
 const cw=[];const L=lv(D);
 for(let z=0;z<8;z++){let b=0;for(let i=0;i<3;i++)if(z>>i&1)b^=lv(r.rel[i]);if(b===L)cw.push(z);}
 if(cw.length!==1)throw Error("original cuff coloring");
 const black=Array.from({length:3},(_,i)=>i).filter(i=>cw[0]>>i&1);
 if(black.length!==2)throw Error("wrong white disk count");
 while(rr.length){
  const k=rr.findIndex(v=>v.w.some(x=>Math.abs(x)>1&&Math.abs(x)<6&&v.w.filter(y=>Math.abs(x)===Math.abs(y)).length===1));
  const {w,i}=rr.splice(k,1)[0],zz=w.findIndex(x=>Math.abs(x)>1&&Math.abs(x)<6&&w.filter(y=>Math.abs(x)===Math.abs(y)).length===1);
  const z=w[zz],b=[...inv(w.slice(0,zz)),6+i,...inv(w.slice(zz+1))],Z=z>0?b:inv(b);
  const f=x=>x===Math.abs(z)?Z:x===-Math.abs(z)?inv(Z):[x];
  const d=D.flatMap(f);D.splice(0,D.length,...d);J=J.flatMap(f);for(const o of rr)o.w=o.w.flatMap(f);free.splice(free.indexOf(Math.abs(z)),1);
 }
 return {free,D,J,black};
}
function model(e,typ,sg){
 const X=e.free.slice(), M=[];
 const newG=()=>{const x=9+X.length;X.push(x);return x;};
 const cuff=f=>{
  if(f==="d")return [];
  if(f==="n"){const x=newG();return [x,x];}
  if(f==="o"){const x=newG(),y=newG();return [x,y,-x,-y];}
  if(f==="N"){const x=newG(),y=newG();return [x,x,y,y];}
  if(f==="a")return [];
  throw Error("wrong hidden type");
 };
 if(typ.length===2){
  e.black.forEach((k,j)=>M[k]=sg>>j&1?cuff(typ[j]):inv(cuff(typ[j])));
 }else{
  const p=newG(),t=newG(),w=cuff(typ[0]),[a,b]=e.black;
  M[a]=sg&1?[p]:[-p];const v=[-p,...inv(w)]; M[b]=[t,...(sg&2?v:inv(v)),-t];
 }
 const sub=x=>Math.abs(x)<6?[x]:x>0?M[x-6]??[]:inv(M[-x-6]??[]);
 return {free:X,D:e.D.flatMap(sub),J:e.J.flatMap(sub)};
}

function integral(w,n){
 const z=Array(n).fill(0),Q=Array.from({length:n},()=>Array(n).fill(0));
 for(const x of w){const j=Math.abs(x)-1,a=Math.sign(x);for(let i=0;i<n;i++)Q[i][j]+=z[i]*a;if(a<0)Q[j][j]++;z[j]+=a;}
 return {Q,z};
}
function evenWord(w,f,theta,s,omit){
 const l=[];let p=s;for(const x of w){const i=f.indexOf(Math.abs(x)),g=(theta>>i)&1;
  if(x<0)p^=g;const k=2*i+p;if(k!==omit)l.push(Math.sign(x)*(k<omit?k+1:k));
  if(x>0)p^=g;}
 if(p!==s)throw Error("nonclosed word");return l;
}
function invmod(A,v,m){
 const mod=x=>(x%m+m)%m,n=A.length,B=A.map((a,i)=>[...a, v[i]].map(mod));
 for(let i=0;i<n;i++){let j=i;while(j<n&&B[j][i]%2===0)j++;if(j===n)throw Error("no odd pivot");
  [B[i],B[j]]=[B[j],B[i]];
  const u=Array.from({length:m},(_,x)=>x).find(x=>mod(x*B[i][i])===1);
  B[i]=B[i].map(x=>mod(x*u));for(let l=0;l<n;l++)if(l!==i){const k=B[l][i];B[l]=B[l].map((x,j)=>mod(x-k*B[i][j]));}
 }
 return B.map(r=>r.at(-1));
}
const out=[];
for(const q of receipt.rows){const r=matching[q.i];if(!(r.coh&&r.b===3&&(r.x.length===1||r.y.length===1)))continue;
 for(const u of q.phases){const e=visible(r,u);for(const type of ["a"])for(let sg=0;sg<4;sg++){
  const f=model(e,type,sg),t=tensor(f.D,f.free),o=f.free.findIndex((_,j)=>t>>j&1);
  if(t===null||t&1||o<0)throw Error("bad deck");
  const D=chain(f.D,f.free,t,0),E=chain(f.D,f.free,t,1),J0=chain(f.J,f.free,t,0),J1=chain(f.J,f.free,t,1);
  if(D.some((x,i)=>x!==E[i]))throw Error("bad old lifts");
  let H=0,P=0,A=0,Jp=J0.map((x,i)=>x+J1[i]),Ja=J0.map((x,i)=>x-J1[i]);
  for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){
   for(let k=j+1;k<D.length;k++)H=gcd(H,det3(D,J0,J1,i,j,k));
   P=gcd(P,det2(D,Jp,i,j));A=gcd(A,det2(D,Ja,i,j));
  }
  if(H===1){out.push({i:q.i,u,type,sg,h:H});continue;}
  if(H!==2&&H!==4&&H!==8||P%H)throw Error("unexpected invariant index");
  const d0=evenWord(f.D,f.free,t,0,2*o),d1=evenWord(f.D,f.free,t,1,2*o),j=evenWord(f.J,f.free,t,0,2*o);
  const nn=2*f.free.length, T=nn;
  const Q=integral([...d0,-T,...inv(d1),T],nn),jz=integral(j,nn).z;
  if(Q.z.some(Boolean)||Q.Q.some((rw,k)=>rw.some((x,l)=>x!==-Q.Q[l][k])))throw Error("bad cap tensor");
  const v=invmod(Q.Q,jz,H), alpha=v[T-1], beta=v[2*o];
  const phase=((beta-2*alpha)%H+H)%H;
  out.push({i:q.i,u,type,sg,h:H,alpha,beta,phase,orient:t});
 }}}
if(out.length!==64)throw Error("wrong orientation/cuff template count");
const counts={};
for(const z of out){
 const k=z.h+"/"+(z.phase??"-");counts[k]=(counts[k]??0)+1;
 if(z.h===8&&z.phase!==3&&z.phase!==5)throw Error("wrong actual full-primary phase");
}
if(counts["1/-"]!==32||counts["2/1"]!==16||counts["4/1"]!==4||counts["4/3"]!==4||counts["8/3"]!==4||counts["8/5"]!==4)throw Error("wrong joined phase receipt");
console.log(JSON.stringify({counts,rows:out}));