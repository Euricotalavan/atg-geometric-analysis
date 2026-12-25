"use strict";

// Input is the untouched raw of the actual known-sphere normal bounding-pair chart.
// Expose the already computed unreduced words, without changing any chord or marking.
function run(seedRaw) {
  const op="return {W:[H.red(x),H.red(y)],trace};";
  if(seedRaw.split(op).length!==2) throw Error("unexpected physical seed reader");
  const orig={exports:{}};
  const expose=seedRaw.replace(op,"return {W:[H.red(x),H.red(y)],raw:[x,y],trace};");
  const U=Function("module",expose+";return {sphereSeed,sphereTri,normalTools,H,words};")(orig);
  const old=orig.exports.run();
  if(old.triangles!==36||old.normalComponent.length!==559||old.signedCrossingCount!==56) throw Error("wrong established seed");
  const P=U.sphereSeed(), G=U.sphereTri(P), E=G.edges[0], A=U.normalTools(G,U.H);
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const gs=[38,15,46,19,73,3,35,92], gc=gs.map(i=>E[i]);
  if(gc.some((e,k)=>e.b!==gc[(k+1)%gc.length].a)
     ||new Set(gc.map(e=>e.a)).size!==8
     ||!equal(gc.map(e=>e.ti),[...gs.slice(4),...gs.slice(0,4)])
     ||!equal(gc.filter(e=>e.i%3===0).map(e=>[e.i,P.type[e.i/3],e.x,e.y]),[[15,"A","",""],[3,"A","p",""]])
     ||!equal(U.words(gc),["p",""]))
     throw Error("wrong actual horizontal invariant seed");
  const neckTriangles=new Set(old.actualCenterNecks.flat().map(i=>E[i].a));
  if(gc.some(e=>neckTriangles.has(e.a))) throw Error("gamma shares a literal neck triangle");
  const W0=[1,1,0,0,1,1,1,0,0,1,1,0,0,0,0,1,1,1,0,1,1,0,0,0,1,1,0],
        W=A.orb.map(i=>W0[A.reps.indexOf(i)]);
  if(A.reps.length!==27||W.some((n,i)=>n!==W[E[i].ti]||n!==W[E[i].j])) throw Error("invalid equivariant weights");
  const all=A.curves(W), S=all.find(s=>s.T[0].i.i===0&&s.T[0].j===0);
  if(!S||S.T.length!==14||S.DT.length!==14) throw Error("wrong actual short disjoint twist pair");
  const along=t=>t.map(x=>x.o.i);
  if(!equal(along(S.T),[1,79,85,57,53,81,49,88,76,22,42,26,5,72])
     ||!equal(along(S.DT),[95,107,68,69,64,60,104,98,32,11,12,7,16,36]))
     throw Error("wrong literal thin support");
  const Z=A.move({e:gc},S,W,1);
  if(!equal(Z.trace,[[5,4,-1],[24,6,-1]])
     ||!equal(Z.raw,["rqp","PRqp"])||!equal(Z.W,["rqp","Rq"]))
     throw Error("wrong actual signed contacts or unreduced disk read");
  const actualOnce=["rqp","PRqp"].map(w=>[..."qr"].map(k=>[...w].filter(a=>a.toLowerCase()===k).length));
  if(!equal(actualOnce,[[1,1],[1,1]])) throw Error("not once on both actual new rims");
  return {gammaSeed:gs,gammaMate:gc.map(e=>e.ti),weights:W0,
          shortCircle:[0,0,14],actualSupport:[along(S.T),along(S.DT)],
          signedContacts:Z.trace,unreduced:Z.raw,reduced:Z.W,
          newRimContacts:actualOnce,linkingMagnitude:1};
}
module.exports={run};
