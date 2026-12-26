// Independent arithmetic replay only; no topological or Lean verification.
// Integral reduction: Bézout caps with parity and genuine index-three primitivity.
// Determinant recurrence: exact signed numerator cases and strict moderate band.
function abs(x){return x<0n?-x:x;}
function mod(x,m){return ((x%m)+m)%m;}
function egcd(a,b){
 if(b===0n)return [a,1n,0n];
 const [g,x,y]=egcd(b,a%b);
 return [g,y,x-(a/b)*y];
}
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b];}return a;}
function run(){
 let crtCases=0,crtWitnesses=0,crtOne=0,crtTwo=0;
 let detCases=0,equalityCases=0,descentCases=0;
 const samples=[];
 // n odd and prime to 3, c a unit, a0 modulo 3. These are all residue
 // conditions used in the genuine ordinary cap proof; no assumption on knots.
 for(let n=5n;n<=257n;n+=2n){
  if(n%3n===0n)continue;
  for(let c=1n;c<n;c++){
   if(gcd(n,c)!==1n)continue;
   const [g,alpha0,beta0]=egcd(n,c);
   if(g!==1n||n*alpha0+c*beta0!==1n)throw Error("Bézout error");
   for(let a0=0n;a0<3n;a0++){
    crtCases++;
    const good=[];
    for(let t=0n;t<6n;t++){
      const alpha=alpha0-t*c,beta=beta0+t*n;
      if(n*alpha+c*beta!==1n||gcd(alpha,beta)!==1n)
       throw Error("primitive upper error");
      const P=alpha+a0*beta,Q=3n*beta;
      if(beta%2n===0n&&alpha%2n!==0n&&mod(P,3n)!==0n){
       if(gcd(P,Q)!==1n||mod(P,2n)!==1n||mod(Q,2n)!==0n)
        throw Error("lower primitive/pairing error");
       good.push(t);
      }
    }
    // In the affine t mod3 equation either forbidden one residue or none.
    const zeroCoeff=mod(a0*n-c,3n)===0n;
    if(good.length!==(zeroCoeff?3:2))throw Error("CRT count error");
    crtWitnesses+=good.length;
    if(zeroCoeff)crtOne++;else crtTwo++;
    if(samples.length<4)samples.push({n:String(n),c:String(c),a0:String(a0),t:good.map(String)});
   }
  }
 }
 for(let D=1n;D<=255n;D+=2n){
  for(let A=1n;A<=255n;A+=2n){
   for(const eps of [-1n,1n])for(const p of [-1n,1n]){
    detCases++;
    const value=abs(3n*eps*A-2n*D*p);
    if(value%2n!==1n)throw Error("odd determinant error");
    const same=value===A, expect=D===A&&p===eps;
    if(same!==expect)throw Error("marked equality error");
    if(same)equalityCases++;
    if(3n*A>D&&A<D&&p===eps){
      descentCases++;
      if(!(0n<value&&value<D))throw Error("moderate descent error");
    }
    if(p===-eps&&value<=D)throw Error("unfavourable sign error");
   }
  }
 }
 return {crtCases,crtWitnesses,zeroCoefficientCases:crtOne,nonzeroCoefficientCases:crtTwo,
  detCases,equalityCases,descentCases,samples};
}
module.exports={run};
