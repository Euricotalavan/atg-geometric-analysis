// Exact signed divisor, pillowcase and Fox audit. No bound on m,u is assumed.
const abs=x=>x<0n?-x:x;
const mod=(x,m)=>(x%m+m)%m;
const floor=(x,y)=>{if(y<=0n)throw Error("floor denominator");return (x-mod(x,y))/y;};
const must=(b,msg)=>{if(!b)throw Error(msg);};
function gcdext(a,b){
  if(!b)return [abs(a),a<0n?-1n:1n,0n];
  const q=a/b,r=a%b,[g,x,y]=gcdext(b,r);
  return [g,y,x-q*y];
}
function slope(U,V){
  let [r,s]=U,[g,a,b]=gcdext(r,s);
  must(g===1n,"primitive U");
  if(b%2n){a-=s;b+=r;}
  must(mod(a,2n)===1n&&mod(b,2n)===0n&&a*r+b*s===1n,"even Bezout");
  let p=-s*V[0]+r*V[1],q=a*V[0]+b*V[1];
  if(p<0n){p=-p;q=-q;}
  must(p>0n&&p%2n===0n&&mod(q,2n)===1n&&gcdext(p,q)[0]===1n,"normalized splitter");
  return [p,q];
}
function linking(U,V,cubic=false){
  const [p,q]=slope(U,V);
  const tape=[];
  for(let j=1n;j<p;j++)tape.push(mod(floor(j*q,p),2n)?-1n:1n);
  const e=tape.reduce((a,b)=>a+b,0n),center=(e-1n)/2n;
  let l=0n,B=0n,prefix=0n,atMinusOne=0n;
  for(let j=0;j<tape.length;j++){
    const s=tape[j];
    must(s===tape[tape.length-1-j],"palindromic signs");
    if(j%2===0){
      const k=prefix+(s-1n)/2n, k0=k-center;
      l+=s;B+=s*k0*k0;
      atMinusOne+=s*(mod(k,2n)?-1n:1n);
    }
    prefix+=s;
  }
  must(atMinusOne===p/2n&&B%2n===0n,"true Fox order, even second derivative");
  return cubic?[l,B/2n,p,q]:[l,p,q];
}

const out=[];
for(const m0 of [-2n,2n])for(const u0 of [3n,7n]){
 const p0=m0/2n, q0=(u0-5n)/2n, row=[];
 for(const r of [0n,2n])for(const s of [0n,2n]){
  const m=m0+10n*r,u=u0+10n*s,H=[m+5n,m],L=[u,5n-3n*u];
  const [l,c,p,z]=linking(H,L,true),[P]=linking(H,[1n,0n]),[Q]=linking([1n,-2n],L);
  must(P===p0+r&&Q===q0+s&&l===P+Q-1n&&l!==0n,"exact marked linking");
  must(c===2n-r-s-2n*P*Q,"exact sample cubic");
  row.push([p,mod(z,2n*p),l,c].join(":"));
 }
 out.push([m0,u0,row.join(",")].join(";"));
}
must(out.join("\n")===[
 "-2;3;6:7:-3:0,146:187:-1:2,146:203:-1:2,1886:2623:1:-4",
 "-2;7;34:43:-1:4,174:223:1:6,494:687:1:-2,2234:3107:3:-8",
 "2;3;34:19:-1:4,494:279:1:-2,174:103:1:6,2234:1323:3:-8",
 "2;7;126:71:1:0,586:331:3:-6,586:347:3:-6,2646:1567:5:-20"
].join("\n"),"all sixteen cubic samples");
if(typeof console!=="undefined")console.log(out.join("\n"));else text(out.join("\n"));