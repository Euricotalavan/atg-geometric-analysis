"use strict";
function gcd(a,b) { while(b) [a,b]=[b,a%b]; return a; }
function floorDiv(a,b) {let r=a%b;if(r<0)r+=b;return (a-r)/b;}
function run() {
  const out={pairs:0,meanTests:0,ordinaryRegular:0,midpointRegular:0,midpointZeroAtOne:0,minOrdinary:null,minMidpoint:null};
  for(let A=2;A<=35;A++) for(let B=A+1;B<=53;B++) {
    if(gcd(A,B)!==1) continue;
    const m=A*B, R=[];
    for(let i=1;i<A;i++) for(let j=1;j<B;j++) {
      const r=B*i+A*j-m;
      if(r>0) R.push(r);
    }
    const C=R.reduce((s,r)=>s+m-2*r,0);
    if(6*C!==(A*A-1)*(B*B-1)) throw Error("mean");
    out.pairs++; out.meanTests++;
    function regular(n) {return R.every(r=>n*r%m!==0);}
    function F(n) {return R.reduce((s,r)=>s+n-1-2*floorDiv(n*r,m),0);}
    for(let n=2;n<=33;n++) if(regular(n)) {
      const f=F(n);
      if(f<=0 || F(n+m)!==f+C || F(-n)!==-f) throw Error("ordinary");
      out.ordinaryRegular++;
      out.minOrdinary=out.minOrdinary===null?f:Math.min(out.minOrdinary,f);
    }
    if(A%2===0 || B%2===0) continue;
    if(R.filter(r=>r%2).length*2!==R.length) throw Error("checkerboard");
    for(let k=1;k<=31;k+=2) if(regular(k)) {
      const plus=(m+k)/2,minus=(m-k)/2;
      if(!regular(plus)||!regular(minus)) throw Error("midpoint guard");
      let pairCount=0,strict=0;
      for(let l=1;l<k-l;l++) {
        const z=R.filter(r=>(r%2===l%2 && k*r>l*m) || (r%2===(k-l)%2 && k*r>(k-l)*m)).length;
        if(2*z>R.length) throw Error("checkerboard inequality");
        pairCount+=z; strict+=2*z<R.length?1:0;
      }
      const twiceG=2*F(plus)-C;
      if(twiceG!==R.length*(k-1)-4*pairCount || 2*F(minus)-C!==-twiceG) throw Error("midpoint identity");
      if(k===1) {
        if(twiceG!==0) throw Error("unit midpoint");
        out.midpointZeroAtOne++;
      } else {
        if(!strict || twiceG<=0) throw Error("strict midpoint");
        out.midpointRegular++;
        out.minMidpoint=out.minMidpoint===null?twiceG/2:Math.min(out.minMidpoint,twiceG/2);
      }
    }
  }
  return out;
}
module.exports={run};