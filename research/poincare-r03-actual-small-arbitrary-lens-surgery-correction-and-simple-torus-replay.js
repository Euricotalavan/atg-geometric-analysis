// Exact arithmetic for rational lens recognition with normalized lens mark
// h=min{h, p-h, h^-1, p-h^-1}, and oriented core k=min(k,p-k).
// All correction-term and Casson-Walker calculations use rationals over BigInt.
function gcd(a,b){return b?gcd(b,a%b):(a<0n?-a:a)}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return add(a,[-b[0],b[1]])}
function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}
function mod(a,p){return(a%p+p)%p}
function coprime(a,b){return gcd(BigInt(a),BigInt(b))===1n}
function inverse(a,p){for(let i=1;i<p;i++)if(mod(a*i,p)===1)return i;throw Error("nonunit")}
function dMinus(p,h,i){
 if(p===1)return Q(0);
 const P=BigInt(p),H=BigInt(h),z=BigInt(2*i+1-p-h);
 return sub(Q(P*H-z*z,4n*P*H),dMinus(h,p%h,i%h));
}
function lambda(p,h){
 let sum=Q(0);for(let i=0;i<p;i++)sum=add(sum,dMinus(p,mod(h,p),i));
 return mul(sum,Q(1,2*p));
}
function lambdaDedekind(p,h){
 let sum=0;for(let j=1;j<p;j++)sum+=(2*j-p)*(2*mod(h*j,p)-p);
 return Q(-sum,8*p*p);
}
function allowedSquareSum(g,A){
 for(let mask=0;mask<(1<<(g-1));mask++){
   let sum=g*g,sg=-1;for(let j=g-1;j>=1;j--)if(mask>>(j-1)&1){sum+=sg*j*j;sg=-sg}
   if(sum===A)return true;
 }
 return false;
}
function run(){
 const rows=[],summary=[],noCorrectionDisagreements=[];
 for(let p=2;p<=16;p++)for(let h=1;h<p;h++)if(coprime(h,p)){
  const a=lambda(p,h),b=lambdaDedekind(p,h);
  if(a[0]!==b[0]||a[1]!==b[1])noCorrectionDisagreements.push({p,h,a:a.map(String),b:b.map(String)});
 }
 for(let p=2;p<=16;p++){
  const n0=rows.length;
  for(let h=1;h<p;h++)if(coprime(h,p)&&h===Math.min(h,p-h,inverse(h,p),p-inverse(h,p)))
  for(let q=1;q<p;q++)if(coprime(q,p))for(const sign of [-1,1])
  for(let k=1;k<=Math.floor(p/2);k++)if(coprime(k,p)&&mod(q*h*k*k-sign,p)===0){
   const A=mul(Q(sign*p,q),sub(lambda(p,h),lambda(p,sign*q)));
   if(A[1]!==1n||A[0]<=0n)continue;
   for(let g=1;q*(2*g-1)<=p;g++)if(allowedSquareSum(g,Number(A[0]))){
    const endpoint=mod(h*k,p),intermediate=Array.from({length:k-1},(_,j)=>mod(h*(j+1),p));
    // beta partial from x0 to x_endpoint; alpha complementary positive or negative
    // boundary interval closes with no intermediate beta crossing.
    let m=null;
    if(intermediate.every(x=>x<endpoint))m=(h*k-endpoint)/p+1;
    else if(intermediate.every(x=>x>endpoint))m=(h*k-endpoint)/p;
    const orders=m===null?null:[k,Math.abs(m*p-h*k)];
    const comparisonGenus=orders===null?null:(orders[0]-1)*(orders[1]-1)/2;
    const strict=q*(2*g-1)<p;
    const equalityGenus=comparisonGenus===g;
    const isotopyBound=4*g<=p+1;
    const verdict=h===1?"prior-unit-lens":
      !strict?"hold-endpoint":m===null?"hold-nontorus":
      !equalityGenus?"exclude-comparison-genus":
      isotopyBound?"recognize-simple-torus":"hold-isotopy-bound";
    rows.push({p,h,q,sign,k,g,A:Number(A[0]),endpoint,intermediate,m,orders,comparisonGenus,strict,isotopyBound,verdict});
   }
  }
  summary.push({p,rows:rows.length-n0});
 }
 return {rows,summary,correctionDisagreements:noCorrectionDisagreements,
  holds:rows.filter(r=>r.verdict.startsWith("hold")),
  counts: rows.reduce((a,r)=>(a[r.verdict]=(a[r.verdict]||0)+1,a),{})};
}
module.exports={run};
