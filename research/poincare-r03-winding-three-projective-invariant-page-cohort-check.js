// Exact q=3 projectively invariant page cohort over PSL(2,11); V8/Node.

function PSL(p) {
 const rem=x=>(x%p+p)%p, inv=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(rem(a*b)==1){inv[a]=b;break;}
 const can=a=>a.find(x=>x)>(p>>1)?a.map(x=>rem(-x)):a;
 const key=a=>a.reduce((r,x)=>r*p+x,0), matrices=[],idx=new Map;
 function add(a){const c=can(a),s=key(c);if(!idx.has(s)){idx.set(s,matrices.length);matrices.push(c)}}
 add([1,0,0,1]);
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
  if(a)add([a,b,c,rem((1+b*c)*inv[a])]);
  else if(rem(-b*c)==1)for(let d=0;d<p;d++)add([a,b,c,d]);
 }
 let N=matrices.length;if(N!==p*(p*p-1)/2)throw Error("order "+p+" "+N);
 const Mi=new Uint16Array(N), P=new Uint16Array(N*N);
 for(let i=0;i<N;i++){
  const [a,b,c,d]=matrices[i]; Mi[i]=idx.get(key(can([d,rem(-b),rem(-c),a])));
  for(let j=0;j<N;j++){const [e,f,g,h]=matrices[j];const z=idx.get(key(can([rem(a*e+b*g),rem(a*f+b*h),rem(c*e+d*g),rem(c*f+d*h)])));if(z===undefined)throw Error("product");P[i*N+j]=z;}
 }
 const m=(a,b)=>P[a*N+b], i=a=>Mi[a], adg=(a,b)=>m(m(a,b),i(a)), w=(a,n)=>{if(n<0){a=i(a);n=-n;}let b=0;while(n){if(n%2)b=m(b,a);a=m(a,a);n>>=1;}return b;};
 const cc=[]; for(let a=0;a<N;a++){const t=[];for(let b=0;b<N;b++)if(adg(b,a)===a)t.push(b);cc.push(t);}
 const transit=Array.from({length:N},()=>new Int16Array(N).fill(-1));
 for(let a=0;a<N;a++)for(let t=0;t<N;t++)transit[a][adg(t,a)]=t;
 let pairs=[],vseen=new Set;
 for(let a=0;a<N;a++){
  if(vseen.has(a))continue;
  for(let t=0;t<N;t++)vseen.add(adg(t,a));
  let ps=new Set;
  for(let b=0;b<N;b++){
   if(ps.has(b))continue;
   for(const t of cc[a])ps.add(adg(t,b));
   if(m(a,b)!==m(b,a))pairs.push([a,b]);
  }
 }
 return {N,matrices,m,i,adg,w,cc,transit,pairs};
}
const G=PSL(11), {N,m,i,adg,w,cc,transit,pairs,matrices}=G, p=11;
const rem=x=>(x%p+p)%p, key=a=>a.reduce((r,x)=>r*p+x,0);
const can=a=>a.find(x=>x)>5?a.map(x=>rem(-x)):a;
const ix=new Map(matrices.map((a,j)=>[key(a),j]));
const omega=matrices.map(([a,b,c,d])=>ix.get(key(can([a,rem(2*b),rem(6*c),d]))));
if(omega.some(x=>x===undefined)||new Set(omega).size!==N)throw Error("outer map");
const comm=(x,t)=>m(m(m(t,i(x)),i(t)),x);
function full(x,t) {
 const seen=new Set([0]), Q=[0];
 for(let j=0;j<Q.length;j++)for(const z of [x,t]){
  const v=m(Q[j],z);if(!seen.has(v)){seen.add(v);Q.push(v)}
 }
 return Q.length===N;
}
const P=pairs.filter(([x,t])=>{const v=comm(x,t);return v&&!w(v,5)&&full(x,t)});
if(pairs.length!==658||P.length!==220)throw Error("initial cohort");
function seeds(k){
 const S=[];
 for(const [x,t] of P){
  const v=comm(x,t), c=w(v,-4*k);
  const xp=adg(c,m(i(t),x)), tp=adg(c,m(m(t,i(x)),t)), loc=[];
  for(const e of [0,1]){
   const x0=e?omega[x]:x,t0=e?omega[t]:t,g=transit[x0][xp];if(g<0)continue;
   for(const z of cc[x0]){const a=m(g,z);if(adg(a,t0)===tp)loc.push([e,a]);}
  }
  if(loc.length>1)throw Error("nonunique projective conjugator");
  if(loc.length)S.push({x,t,v,e:loc[0][0],a:loc[0][1]});
 }
 return S;
}
function orbit(S,k){
 const move=([x,t],L)=>L?[x,m(t,x)]:[m(t,x),t];
 const fmt=state=>state.map(([x,t])=>x*N+t).join(",");
 const start=S.map(z=>[z.x,z.t]), Q=[[start,""]], seen=new Set([fmt(start)]);
 const hist=Array(S.length+1).fill(0);let rr=null, example=null;
 function resolve([x,t],{v,e,a}){
  if(v!==comm(x,t))throw Error("boundary");
  const al=y=>adg(a,e?omega[y]:y), X=al(x), T=al(t), g=transit[X][x];
  if(g<0)return null;
  for(const y of cc[X]){
   const A=m(g,y), D=m(adg(A,T),i(t)), H=m(w(D,k),x);
   if(m(H,H)===A&&m(A,w(m(H,i(v)),-2))===D)return [A,D,H];
  }
  return null;
 }
 for(let at=0;at<Q.length;at++){
  const [state,path]=Q[at], witnesses=state.map((pair,j)=>resolve(pair,S[j]));
  hist[witnesses.filter(Boolean).length]++;
  if(path==="")example=witnesses;
  for(const L of [true,false]){
   const next=state.map(pair=>move(pair,L)), z=fmt(next);
   if(!seen.has(z)){seen.add(z);Q.push([next,path+(L?"L":"R")]);}
  }
 }
 const next=start.map(pair=>move(move(pair,false),false));
 rr=next.map((pair,j)=>resolve(pair,S[j])).every(a=>a===null);
 return {states:Q.length,hist,rr,example};
}
for(const k of [3,-3]){
 const S=seeds(k), individual=S.map(s=>orbit([s],k));
 const active=S.filter((s,j)=>individual[j].hist[1]), both=orbit(active,k);
 if(S.length!==8||S.some(s=>!s.e)||active.length!==2 ||
    individual.some(o=>o.states!==150||(o.hist[1]!==0&&o.hist[1]!==110)) ||
    both.states!==150||String(both.hist)!=="40,0,110"||!both.rr ||
    !individual.every(o=>o.rr))throw Error("cohort result");
 const actual=active.map(({x,t,v,a},j)=>({x:matrices[x],t:matrices[t],v:matrices[v],
    g:matrices[a],witness:both.example[j].map(z=>matrices[z])}));
 console.log(JSON.stringify({k,all:pairs.length,orderFiveOnto:P.length,
  projective:S.length,individual:individual.map(o=>o.hist[1]),synchronized:both.states,
  histogram:both.hist,RRmiss:both.rr,actual}));
}