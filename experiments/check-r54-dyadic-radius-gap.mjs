// Dyadic cell certificate. The floating estimate merely proposes a bracket;
// every bracket and every accepted cell is checked by integer inequalities.
const S=1n<<56n, D=4096n, eps=S/100000000n;
const ceil=(n,d)=>(n+d-1n)/d;
function cb(lo,hi){
  if(lo<0n||lo>hi||hi>8n*S)throw Error("argument outside series domain");
  const zl=lo*lo/S,zh=ceil(hi*hi,S);
  let tl=S,th=S,L=S,H=S;
  for(let j=1n;j<=30n;j++){
    const den=S*(2n*j)*(2n*j-1n);
    tl=tl*zl/den;th=ceil(th*zh,den);L+=tl;H+=th;
  }
  H+=2n*ceil(th*zh,S*61n*62n);
  return[L,H];
}
function hb(r,p,q){
 const[x,X]=cb(p*r,p*r),[y,Y]=cb(q*r,q*r),a=x*y/S,b=ceil(X*Y,S);
 const rad=Number(r)/Number(S),v=Math.acosh(Math.cosh(Number(p)*rad)*Math.cosh(Number(q)*rad))/rad;
 const md=BigInt(Math.round(v*Number(S))),lo=md-eps,hi=md+eps;
 const low=cb(r*lo/S,ceil(r*lo,S)),high=cb(r*hi/S,ceil(r*hi,S));
 if(!(low[1]<a&&b<high[0]))throw Error("unverified seed");
 return[lo,hi];
}
function root(n){
 if(n<0n)throw Error("negative root argument");
 if(n<2n)return n;
 let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));
 for(;;){let y=(x+n/x)>>1n;if(y>=x){if(x*x>n||(x+1n)*(x+1n)<=n)throw Error("invalid root");return x;}x=y;}
}
const h=i=>{const r=BigInt(i)*(S/D);return[hb(r,1n,1n),hb(r,1n,2n),hb(r,2n,2n)]};
let old=h(64),min=null,at;
for(let i=64;i<8192;i++){
 const next=h(i+1),L=old[0][0],U=next[0][1],J=old[1][0],H=next[2][1];
 const K=4n*S-H,e0=L*L/S-2n*S,e1=ceil(U*U,S)-2n*S;
 if(!(K>0n&&e0>0n&&J>2n*S))throw Error("nonpositive monotonic branch");
 const t=K+root((K*K+S*e0)/2n),j=J-2n*S,gap=j*j+2n*j*t-S*(S+e1);
 if(gap<=0n)throw Error("undecided cell "+i);
 if(min===null||gap<min){min=gap;at=i;}
 old=next;
}
console.log({cells:8128,minCell:at,gapNumerator:min.toString(),gapDenominator:(S*S).toString()});
