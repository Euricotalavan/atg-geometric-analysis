// Finite matrix register for the balanced derived-word grasper.
"use strict";
const f = n => ((n % 5) + 5) % 5;
const I = [1,0,0,1], minusI = [4,0,0,4];
const format = a => a.join("");
const det = ([a,b,c,d]) => f(a*d-b*c);
const mul = ([a,b,c,d], [e,g,h,j]) =>
  [f(a*e+b*h),f(a*g+b*j),f(c*e+d*h),f(c*g+d*j)];
const inv = ([a,b,c,d]) => [d,f(-b),f(-c),a];
const comm = (x,y) => mul(mul(mul(x,y),inv(x)),inv(y));
function insist(ok,msg) { if (!ok) throw Error(msg); }
function run() {
  const matrices = [];
  for (let a=0;a<5;a++) for (let b=0;b<5;b++)
    for (let c=0;c<5;c++) for (let d=0;d<5;d++) {
      const A = [a,b,c,d];
      if (det(A)===1) matrices.push(A);
    }
  const words = new Set(matrices.map(format));
  insist(matrices.length === 120 && words.size === 120, "bad exact group enumeration");
  for (const x of matrices)
    insist(format(mul(x,inv(x)))===format(I) && format(mul(inv(x),x))===format(I), "bad inverse");
  const witnesses = new Map();
  let pairs = 0;
  for (const x of matrices) for (const y of matrices) {
    pairs++;
    const z = format(comm(x,y));
    insist(words.has(z), "commutator escaped SL2(F5)");
    if (!witnesses.has(z)) witnesses.set(z,[x,y]);
  }
  insist(pairs===14400 && witnesses.size===120, "commutator map not onto");
  for (const z of matrices) {
    const [x,y]=witnesses.get(format(z));
    insist(format(comm(x,y))===format(z),"bad written witness");
  }
  const leaves = (d,z) => d===0 ? [z] : witnesses.get(format(z)).flatMap(x=>leaves(d-1,x));
  const evaluate = a => a.length===1 ? a[0] :
    comm(evaluate(a.slice(0,a.length/2)),evaluate(a.slice(a.length/2)));
  const examples = [];
  for (let d=1;d<=8;d++) {
    const list=leaves(d,minusI), result=evaluate(list);
    insist(list.length === 2**d && format(result)===format(minusI), "bad balanced recursive witness");
    examples.push({depth:d,leaves:list.length,value:result});
  }
  return {matrices:matrices.length,pairs,commutators:witnesses.size,minusIWitness:witnesses.get(format(minusI)),examples};
}
module.exports = {run};