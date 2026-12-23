// Exact signed divisor, pillowcase and Fox audit. No bound on m,u is assumed.
const bound=2743n;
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
function framings(l,c3,A2){
  // Products are l^2±1. Conditions are in the signed Fox convention.
  const R12=l*l*l-l-12n*c3;
  const goal24=2n*R12+48n*A2;
  const opts=[];
  if(l===0n){
    if(abs(c3)===2n*abs(A2))opts.push("unsigned zero-link");
    return opts;
  }
  for(const ep of [-1n,1n]){
    const prod=l*l+ep;
    if(prod===0n){if(goal24===0n)opts.push("0/*:e=-1");continue;}
    for(let a=1n;a*a<=prod;a++){
      if(prod%a)continue;
      const b=prod/a;
      for(const s of [-1n,1n]){
        const signature=ep===1n?2n*s:0n;
        const C24=3n*ep*signature+s*(a+b)*(2n*l*l-prod-2n);
        if(C24===goal24)opts.push([s*a,s*b,ep].join("/"));
      }
    }
  }
  return opts;
}
const high=x=>[2n,3n].includes(mod(x,5n));
const certified=[],remaining=[],zeros=[];
let determinants=0,parityRows=0,number=0;
for(let d=-bound;d<=bound;d++){
  if(abs(d)<=546n||d%2n||![1n,4n].includes(mod(d,5n)))continue;
  determinants++;
  const n=4n*d-25n;
  for(let A=-abs(n);A<=abs(n);A++){
    if(!A||n%A||mod(A,8n)!==7n)continue;
    const B=n/A;if(mod(B,8n)!==1n)continue;
    parityRows++;
    const m=(A-15n)/4n,u=(5n-B)/4n;
    if(!high(m)||!high(u))continue;
    number++;
    const H=[m+5n,m],L=[u,5n-3n*u];
    const [l,c3,p,q]=linking(H,L,true);
    const [P]=linking(H,[1n,0n]),[Q]=linking([1n,-2n],L);
    must(H[0]*L[1]-H[1]*L[0]===d&&p===abs(d),"literal determinant");
    const A2=(P-Q)*(P-Q)-l*(P+Q);
    const row=[d,m,u,p,q,l,c3,P,Q,A2].join(":");
    const opts=framings(l,c3,A2);
    if(l===0n)zeros.push(row);
    if(opts.length)remaining.push(row+":"+opts.join(","));
    else certified.push(row);
  }
}
function evenCF(num,den){
  const a=[];
  while(den){
    if(den<0n){num=-num;den=-den;}
    const f=2n*floor(num+den,2n*den),r=num-f*den;
    a.push(f); [num,den]=[den,r];
  }
  return a;
}
function KP(p,q){
  const a=evenCF(p,mod(q,p));
  let x=[0n,0n,0n,0n],y=[1n,0n,0n,0n];
  for(let j=0;j<a.length;j++){
    const b=(j%2?-1n:1n)*a[j]/2n;
    const z=x.map((k,i)=>k+(i?b*y[i-1]:0n));
    [x,y]=[y,z];
  }
  return [y[1],y[3]];
}
for(const row of [...certified,...remaining]){
  const [, , , p,q,l,c3]=row.split(":").slice(0,7).map(BigInt);
  const [g,k]=KP(p,q);
  must(abs(g)===abs(l)&&abs(g*g*g-g-12n*k)===abs(l*l*l-l-12n*c3),"even Conway unsigned cross-check "+row);
}

must(determinants===876&&parityRows===2763&&number===596&&certified.length===591&&zeros.length===14,"exact interval counts");
must(remaining.join("\n")===[
 "-1886:18:23:1886:2623:1:-4:1:1:-2:0/*:e=-1,-1/-2/1,1/2/1",
 "-1714:-2:247:1714:2203:23:28:-1:25:124:12/44/-1",
 "-1714:242:3:1714:1027:23:28:25:-1:124:12/44/-1",
 "2464:-32:23:2464:3467:-4:11:-4:1:13:1/15/-1,1/17/1",
 "2464:18:-27:2464:3427:-4:11:1:-4:13:1/15/-1,1/17/1"
].join("\n"),"exact five topology candidates");
const out=[
 "candidate d signs "+determinants+"; parity rows "+parityRows+"; strict rows "+number,
 "excluded rows "+certified.length,
 "zero-link rows "+zeros.length,
 "remaining rows "+remaining.length+"\n"+remaining.join("\n")
].join("\n");
if(typeof console!=="undefined") console.log(out); else text(out);