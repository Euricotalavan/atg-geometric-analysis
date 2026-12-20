// Finite negative-type violation in the triangular three-page book.
// Points: 15 columns at x=(i-7)/8; per column spine weight -1 and
// three separate tip weights +1/3 at height 1/8. Total weight is zero.
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x){if(x*x>n||(x+1n)*(x+1n)<=n)throw Error("invalid square-root enclosure");return x;}x=y;}}
const D=10n**9n;
let lower=-30n*D; // scaled by 3D; 15 * (-2/3)
for(let j=1n;j<=14n;j++){
  const a=isqrt((j*j+4n)*D*D);
  const b=isqrt((j*j+1n)*D*D)+1n;
  const K=4n*j*D+2n*a-6n*b;
  lower+=2n*(15n-j)*K;
}
if(lower!==70168480n)throw Error("quadratic form did not match exact expected lower bound");
console.log({points:60,positiveLowerNumerator:lower.toString(),denominator:(24n*D).toString()});
