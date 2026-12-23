// q=2 native slope marker stress and cyclotomic axis receipt.
// a represents A; b/B represent B and B^{-1} in C2*C3.
const check=(x,m)=>{if(!x)throw new Error(m)};
const neg=s=>s==="b"?"B":"b";
const inv=s=>[...s].reverse().map(c=>c==="a"?"a":neg(c)).join("");
const block=s=>[...s].map(c=>"a"+c).join("");
const rot=(s,i)=>s.slice(i)+s.slice(0,i);
const sym=s=>[...new Set([s,inv(s)].flatMap(x=>[...x].map((_,i)=>rot(x,i))))];
const exp=c=>c==="b"?1:2;
function push(a,c){
  if(!a.length || (a.at(-1)==="a")!==(c==="a")) {a.push(c);return;}
  const x=a.pop();
  if(c!=="a"){const e=(exp(x)+exp(c))%3;if(e)a.push(e===1?"b":"B");}
}
function cyclic(s){
  let a=[];for(const c of s)push(a,c);
  while(a.length>1 && (a[0]==="a")===(a.at(-1)==="a")){
    const c=a.shift();push(a,c);
  }
  return a.join("");
}
function cap(r,t){
  if(r===t)return 0;
  const end=Math.min(r.length,t.length);let j=0;
  while(j<end&&r[j]===t[j])++j;
  return j+(j<end && ((r[j]==="a")===(t[j]==="a"))?1:0);
}
function minimum(r,all){
  const jump=[...r].map((_,i)=>{const u=rot(r,i);return all.reduce((m,t)=>Math.max(m,cap(u,t)),0);});
  let ans=Infinity;
  for(let i=0;i<r.length;i++){
    const d=Array(r.length+1).fill(Infinity);d[0]=0;
    for(let j=0;j<r.length;j++) if(d[j]+1<ans)
      for(let h=1;h<=jump[(i+j)%r.length]&&j+h<=r.length;h++)
        d[j+h]=Math.min(d[j+h],d[j]+1);
    ans=Math.min(ans,d[r.length]);
  }
  return ans;
}
const cusp=sym(block("b".repeat(47)));
const seen=new Set(), pieceMinima={};
function walk(a,b,c,d,U,V){
  const x=a+c,y=b+d;if(x+y>25)return;
  const w=U+V;
  check(w.startsWith("bBBb"),"first page prefix");
  const X=(w.slice(1)+"b").replace(/^B+/,"");
  check(X.length===w.length-2 && !(X.length%2) && X[0]==="b" && X.at(-1)==="b","normalized endpoints");
  const P=X.slice(1,-1);
  for(let i=0;i<P.length;i+=2)check(P[i]===neg(P[i+1]),"opposite-letter pair");
  const Y="b"+[...P].reverse().map(neg).join("")+"b";
  check(!/bbb|BBB/.test(X+":"+Y),"run bound");
  const W=block(X+"BBBBB"+Y+"BBBBB");
  const D6=block("BBBBBB"),Z=block(X),direct=cyclic(Z+D6+inv(Z)+D6);
  check(direct.length===W.length&&(W+W).includes(direct),"exact cyclic product");
  const family=sym(W+W),all=family.concat(cusp);
  const k=Math.min(minimum(W+W,all),minimum(inv(W+W),all));
  check(k>=6,"small-cancellation failure at "+x+","+y);
  check(!seen.has(x+","+y),"repeated slope");seen.add(x+","+y);
  pieceMinima[k]=(pieceMinima[k]??0)+1;
  walk(x,y,c,d,w,V);walk(a,b,x,y,U,V+U);
}
walk(1,0,0,1,"bB","Bb");
const gcd=(a,b)=>b?gcd(b,a%b):a;
let want=0;for(let a=1;a<25;a++)for(let b=1;a+b<=25;b++)if(gcd(a,b)===1)want++;
check(seen.size===want&&want===199,"slope roster");
check(JSON.stringify(pieceMinima)==='{"6":1,"8":198}',"piece histogram");
const r=500363,z=226013,mod=x=>(x%r+r)%r;
for(let t=2;t*t<=r;t++)check(r%t,"not prime");
const pow=(a,n)=>{let b=1;for(;n;n=Math.floor(n/2),a=mod(a*a))if(n%2)b=mod(a*b);return b;};
check((r-1)%47===0&&z!==1&&pow(z,47)===1,"split root");
const ws=new Set();let axisNorm=1;
for(let i=1;i<=23;i++){
 const w=mod(pow(z,i)+pow(z,47-i));ws.add(w);
 const v=mod(2+mod(mod(w*w)*w)-3*w);
 const a=mod(1+w);
 axisNorm=mod(axisNorm*mod(2-v*mod(a*a)));
}
check(ws.size===23&&axisNorm===349210&&axisNorm!==1&&axisNorm!==r-1,"axis norm product");
console.log(JSON.stringify({q:2,actualNonaxis:seen.size,pieceMinima,axisNorm}));