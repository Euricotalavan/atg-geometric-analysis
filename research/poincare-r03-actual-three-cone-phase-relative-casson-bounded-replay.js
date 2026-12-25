"use strict";

// Conditional signed relative Casson test for the exact phase scan at p <= 500.
// Feed the untouched phase module (source string); its own run(500) constructs
// the exact mark rows. All subsequent arithmetic is BigInt, including the
// Dedekind sums. Passing tests necessary arithmetic only, not occurrence.
function dedekindNumerator(a,p) {
  a=BigInt(a); p=BigInt(p);
  let s=0n;
  for(let j=1n;j<p;j++) s+=(2n*j-p)*(2n*(a*j%p)-p);
  return s;                        // s(a,p) = s/(4*p*p)
}
function fnv1a32(s) {
  let h=0x811c9dc5;
  for(let i=0;i<s.length;i++) h=Math.imul(h^s.charCodeAt(i),0x01000193)>>>0;
  return h.toString(16).padStart(8,"0");
}
function run(phaseSource) {
  const m={exports:{}};
  Function("module",phaseSource)(m);
  const phase=m.exports.run(500);
  if(phase.maxP!==500||phase.examined!==31861||phase.accepted!==499||
     phase.fnv1a32!=="f5d7f3c9") throw Error("wrong phase predecessor");
  const rows=[], accepted=[], rare=[], baseCounts={}, bySignature={};
  for(const row of phase.rows) {
    const [p,q,h,delta,sig]=row;
    const P=BigInt(p), Q=BigInt(q), H=BigInt(h), De=BigInt(delta);
    if((H*H-De*30n*Q)%P!==0n) throw Error("wrong marked sign");
    const sigma=(p+5)%6===0?1n:-1n;
    const r0=(P+5n*sigma)/6n;
    if(6n*r0!==P+5n*sigma||r0<=0n||r0>=P)throw Error("bad reference");
    let D2=0n;
    for(const [i,c] of phase.bySignature[sig].terms)D2+=BigInt(c)*BigInt(i)**2n;
    if(D2%2n!==0n)throw Error("nonintegral reciprocal D");
    const D=D2/2n;
    const num=dedekindNumerator(Q,P)-De*sigma*dedekindNumerator(r0,P)+
              8n*P*(De*sigma*r0-Q*D);
    const den=8n*P*P;
    if(num%den!==0n)throw Error("noninteger base relative Casson");
    const c0=num/den;
    const etas=(p%2===0||q%2===0)?[0n]:[0n,1n];
    const ok=etas.filter(e=>c0===e).map(String);
    const rec=[...row,String(D),String(c0),ok];
    rows.push(rec);
    baseCounts[String(c0)]=(baseCounts[String(c0)]||0)+1;
    bySignature[sig]??={"0":0,"-1":0};
    bySignature[sig][String(c0)]=(bySignature[sig][String(c0)]||0)+1;
    if(ok.length)accepted.push(rec);
    if(phase.bySignature[sig].count<=2)rare.push(rec);
  }
  if(rows.length!==499||baseCounts["0"]!==237||baseCounts["-1"]!==262||
     Object.keys(baseCounts).length!==2||accepted.length!==237||
     accepted.some(r=>r[r.length-1].join()!=="0")||rare.length!==9||
     rare.filter(r=>r[r.length-1].length).length!==8)
    throw Error("bad exact Casson replay");
  return {phaseHash:phase.fnv1a32,examined:rows.length,baseCounts,
          survivors:accepted.length,bySignature,rare,
          allRowsHash:fnv1a32(JSON.stringify(rows)),
          survivorHash:fnv1a32(JSON.stringify(accepted))};
}
module.exports={run};