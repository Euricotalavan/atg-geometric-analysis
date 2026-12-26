// Exact arithmetic checkpoints for the R589 rational annular braid register.
// The note proves continuous monotonicity between these checkpoints.
const frac=(n,d=1n)=>{n=BigInt(n); d=BigInt(d);if(d<0n){n=-n;d=-d}
  const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);const g=gcd(n,d);return [n/g,d/g];};
const add=([a,b],[c,d])=>frac(a*d+b*c,b*d),neg=([a,b])=>[-a,b],
sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>frac(a*c,b*d),
div=([a,b],[c,d])=>frac(a*d,b*c),cmp=(a,b)=>Math.sign(Number(sub(a,b)[0])),
repr=([a,b])=>a.toString()+(b===1n?"":"/"+b.toString());
const f=(n,d=1)=>frac(n,d), e=f(1,10);
function re(q) {
  const g=div(sub(f(2),mul(e,q)),add(sub(f(4),mul(f(4),mul(e,q))),mul(e,e)));
  const lead=neg(div(q,mul(f(2),e)));
  return [sub(add(f(1),lead),div(g,f(2))),add(lead,mul(f(3,2),g))];
}
const inv=w=>w.slice().reverse().map(x=>-x);
function prod(...p){const w=[];for(const u of p)for(const l of u){if(w.length&&w.at(-1)===-l)w.pop();else w.push(l);}return w;}
const subst=(g,w)=>prod(...w.map(x=>x>0?g[x-1]:inv(g[-x-1])));
function act(w){let f=[[1],[2],[3],[4]];
  for(const j of w){const k=Math.abs(j)-1;const g=[[1],[2],[3],[4]];
    if(j>0){g[k]=[k+1,k+2,-k-1];g[k+1]=[k+1];}
    else{g[k]=[k+2];g[k+1]=[-k-2,k+1,k+2];}
    f=g.map(v=>subst(f,v));
  }return f;
}
function run(){
 const [yStart,xStart]=re(f(1)),[yJoin,xJoin]=re(div(e,f(2))),[yEnd,xEnd]=re(f(-1));
 if(!(cmp(yStart,xStart)<0&&cmp(xStart,f(0))<0&&cmp(yJoin,f(1,2))===0&&cmp(xJoin,f(1,2))===0&&cmp(f(1),xEnd)<0&&cmp(xEnd,yEnd)<0))throw Error("real checkpoints mismatch");
 // Physical crossing signs from the imaginary formulae: x and y are above
 // the two stationary points; x is above y at their own exchange.
 const stem=[2,1,-2,3,2], positiveComplexMeridian=[-2,-2];
 const word=prod(stem,positiveComplexMeridian,inv(stem));
 const conjugate=prod([-1,-1],[-3,-2,-2,3],[1,1]);
 if(JSON.stringify(act(word))!==JSON.stringify(act(conjugate)))throw Error("Artin action mismatch");
 return {epsilon:repr(e),start:[yStart,xStart].map(repr),join:[yJoin,xJoin].map(repr),end:[yEnd,xEnd].map(repr),
   stem,positiveComplexMeridian,word,conjugate,artinAction:act(word),pass:true};
}
module.exports={run};