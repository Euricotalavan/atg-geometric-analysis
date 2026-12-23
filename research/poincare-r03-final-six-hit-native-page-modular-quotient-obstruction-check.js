// Exact modular witness checks. No exclusion is inferred from a false result.
const P={2:[47],3:[71],4:[5,19],5:[7,17],6:[11,13],7:[167],8:[191]};
const gcd=(a,b)=>b===0?Math.abs(a):gcd(b,a%b);
function field(p){
  const mod=n=>((n%p)+p)%p;
  const I=[1,0,0,1];
  const mul=([a,b,c,d],[e,f,g,h])=>[mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)];
  const inv=([a,b,c,d])=>[d,mod(-b),mod(-c),a];
  const projId=([a,b,c,d])=>a===d&&(a===1||a===p-1)&&b===0&&c===0;
  const pow=(a,n)=>{let rot=I;for(;n;n>>=1,a=mul(a,a))if(n&1)rot=mul(rot,a);return rot;};
  const A=[0,p-1,1,0],B=[0,p-1,1,1],m=mul(inv(B),A),n=mul(inv(m),B);
  if(!projId(pow(A,2))||!projId(pow(B,3))||!projId(pow(m,p))||projId(m))throw Error("bad modular tuple");
  if(!projId(mul(mul(mul(m,n),m),inv(mul(mul(n,m),n)))))throw Error("bad braid");
  const x=mul(n,inv(m)),y=mul(mul(m,x),inv(m));
  return {p,m,n,x,y,mul,inv,projId,pow,I};
}
const C={};for(const [q,ps] of Object.entries(P))C[q]=ps.map(p=>{if((24*q-1)%p)throw Error("bad surgery order");return field(p);});
function basis(a,b) {
  if(a===0)return ["y","x"];
  if(b===0)return ["x","y"];
  if(a>b)return basis(a-b,b).map(u=>u.replaceAll("y","xy"));
  return basis(a,b-a).map(u=>u.replaceAll("x","xy"));
}
function evalw(s,R,a,b){
  let z=R.I;
  for(const c of s){let w=c==="x"?R.x:R.y;if(c==="x"?a<0:b<0)w=R.inv(w);z=R.mul(z,w);}
  return z;
}
function witnesses(q,a,b){
  if(gcd(a,b)!==1)throw Error("not primitive");
  const [u,v]=basis(Math.abs(a),Math.abs(b));
  return C[q].flatMap(R=>{
    const x=evalw(u,R,a,b), y=evalw(v,R,a,b), xx=R.mul(x,x);
    const c=R.mul(R.mul(R.mul(xx,y),R.inv(xx)),R.inv(y));
    if(!R.projId(R.pow(c,q)))return [];
    return [{r:R.p,a,b,u,v,wordMatrix:c}];
  });
}
const samples={4:[7],6:[3,7,13],7:[3],8:[7,13]};
for(const [q,ks] of Object.entries(samples))for(const k of ks){
  // k=a^2+ab+b^2>=3a^2/4 and symmetrically >=3b^2/4.
  const n=Math.ceil(Math.sqrt(4*k/3)), pairs=[];
  for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(a*a+a*b+b*b===k&&gcd(a,b)===1&&(a>0||(a===0&&b>0))){
    const w=witnesses(q,a,b);
    if(!w.length)throw Error("missing witness "+[q,k,a,b]);
    pairs.push([a,b,w.map(z=>z.r)]);
  }
  if(!pairs.length)throw Error("empty primitive norm");
  console.log(JSON.stringify({q:+q,k,pairs}));
}

// Full finite-state reachable trace orbit; no bound on primitive input coordinates.
const expected={2:[2068,96,1972],3:[4828,284,4544],4:[12160,2432,9728],5:[9520,896,8624],6:[18304,13728,4576],7:[27388,2000,25388],8:[35908,2664,33244]};
const mod=(p,z)=>(z%p+p)%p;
const tr=(p,X)=>mod(p,X[0]+X[3]);
function begins(R,s) {
  const y=s<0?R.inv(R.y):R.y;
  return [tr(R.p,R.x),tr(R.p,y),tr(R.p,R.mul(R.x,y))];
}
function traceWitness(q,p,[a,b,c]){
  if(a===0)return true;
  const kap=mod(p,a*a+b*b+c*c-a*b*c-2), d=mod(p,2-a*a*(2-kap));
  if(d===2||d===p-2)return false;
  let u=2,v=d;
  for(let i=2;i<=q;i++)[u,v]=[v,mod(p,d*v-u)];
  return v===2||v===p-2;
}
for(let q=2;q<=8;q++){
  const roots=[C[q].map(R=>begins(R,1)),C[q].map(R=>begins(R,-1))],
        key=a=>a.flat().join(","), seen=new Set(roots.map(key)), queue=roots.slice();
  let accept=0,survive=0;
  for(let h=0;h<queue.length;h++){
    const Z=queue[h];
    if(Z.some((s,j)=>traceWitness(q,P[q][j],s)))accept++;else survive++;
    for(let d=0;d<2;d++){
      const next=Z.map(([a,b,c],j)=>d===0?[c,b,mod(P[q][j],b*c-a)]:[a,c,mod(P[q][j],a*c-b)]);
      const k=key(next);if(!seen.has(k)){seen.add(k);queue.push(next);}
    }
  }
  const out=[queue.length,accept,survive];
  if(out.join()!==expected[q].join())throw Error("wrong reachable triple "+q+": "+out);
  console.log(JSON.stringify({q,states:out[0],accept,survive}));
}
