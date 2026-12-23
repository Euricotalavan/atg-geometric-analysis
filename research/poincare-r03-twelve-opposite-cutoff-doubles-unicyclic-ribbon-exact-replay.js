"use strict";
// Actual A0 equality: six exterior disks and six mixed rectangles.
// This is an upper menu, not a realization test.
const N=12,M=24,darts=Array.from({length:N},(_,i)=>i),corners=Array.from({length:M},(_,i)=>i);
const cuff=corners.map(i=>i^1);
function* pairings(A){
  if(!A.length){yield [];return;}
  const a=A[0];
  for(const b of A.slice(1))
    for(const tail of pairings(A.filter(t=>t!==a&&t!==b)))
      yield [[a,b],...tail];
}
function cycles(A,B){
  const owner=Array(M).fill(-1),lists=[];
  for(let i=0;i<M;i++)if(owner[i]<0){
    const L=[i];owner[i]=lists.length;
    for(const j of L)for(const k of [A[j],B[j]])
      if(owner[k]<0){owner[k]=lists.length;L.push(k);}
    lists.push(L);
  }
  return [owner,lists];
}
function run(deg){
  const node=[],owner=[];
  for(let i=0,h=0;i<deg.length;i++){
    node.push(Array.from({length:deg[i]},()=>h++));
    for(const a of node[i])owner[a]=i;
  }
  // Each X disk is read along its true boundary orientation. Its cuff side
  // is 2a -> 2a+1; its following arc side is 2a+1 -> 2*next(a).
  const odd=a=>2*a+1;
  const end=a=>2*node[owner[a]][(node[owner[a]].indexOf(a)+1)%deg[owner[a]]];
  const st={pairs:0,connected:0,deck:0,shape:0,outsideUnit:0,outsideEven:0,survivingCharts:0,nativeLabels:0,nativeDiskUnit:0};
  const byShape={},rows={};
  function* discPairs(A){
    if(!A.length){yield [];return;}
    const a=A[0];
    for(const b of A.slice(1).filter(i=>deg[i]===deg[a]))
      for(const t of discPairs(A.filter(i=>i!==a&&i!==b)))
        yield [[a,b],...t];
  }
  const discSystems=[...discPairs([0,1,2,3,4,5])];
  function readDeck(Q,B,T,i=0){
    if(i<Q.length){
      const [u,v]=Q[i], [L,R]=[node[u],node[v]].map(w=>w.flatMap(a=>[2*a,2*a+1]));
      for(let o=0;o<L.length;o+=2){
        for(let j=0;j<L.length;j++){
          const k=(o-j+L.length)%L.length;
          T[L[j]]=R[k];T[R[k]]=L[j];
        }
        readDeck(Q,B,T,i+1);
      }
      return;
    }
    st.deck++;
    const [face,C]=cycles(B,T.map(v=>T[B[v]]));
    const shape=C.map(w=>w.length).sort((a,b)=>a-b).join();
    if(shape!=="2,2,4,4,6,6"&&shape!=="4,4,4,4,4,4")return;
    const D=C.map(w=>face[T[w[0]]]);
    if(D.some((j,i)=>j===i||D[j]!==i||C[j].length!==C[i].length))return;
    st.shape++;
    const actual=C.flatMap((w,i)=>i<D[i]?[i]:[]);
    if(actual.length!==3)throw Error("inside deck orbits");
    const r=face.map(i=>actual.indexOf(Math.min(i,D[i])));
    const R=Q.map(([i])=>{
      const x=[0,0,0];
      for(const a of node[i]){x[r[2*a]]++;x[r[2*a+1]]++;}
      return x;
    });
    // The degree-three or degree-four exterior pair is always last;
    // the other two pairs are the two genuine old/native annuli.
    if(Q[2][0]!==4)throw Error("extra disk pairing");
    if(R[2].includes(1)){st.outsideUnit++;return;}
    if(R[2].every(x=>x%2===0)){st.outsideEven++;return;}
    st.survivingCharts++;
    byShape[shape]=(byShape[shape]??0)+1;
    for(let m=0;m<3;m++){
      if(shape==="2,2,4,4,6,6"&&C[actual[m]].length!==2)continue;
      for(let e=0;e<2;e++){
        st.nativeLabels++;
        if(!R[e].some((x,i)=>x===1&&i!==m))throw Error("unresolved native label");
        st.nativeDiskUnit++;
        const receipt=JSON.stringify({inside:actual.map(i=>C[i].length),mobius:m,native:R[e],old:R[1-e],extra:R[2]});
        rows[receipt]=(rows[receipt]??0)+1;
      }
    }
  }
  for(const p of pairings(darts)){
    st.pairs++;
    const seen=new Set([0]);
    while(true){
      const before=seen.size;
      for(const [a,b] of p){
        if(seen.has(owner[a]))seen.add(owner[b]);
        if(seen.has(owner[b]))seen.add(owner[a]);
      }
      if(seen.size===before)break;
    }
    if(seen.size!==6)continue;
    st.connected++;
    const B=Array(M).fill(-1);
    for(const [a,b] of p){
      B[odd(a)]=end(b);B[end(b)]=odd(a);
      B[odd(b)]=end(a);B[end(a)]=odd(b);
    }
    if(B.some((a,i)=>a===i||a<0||B[a]!==i))throw Error("mixed bank pairing");
    if(cycles(cuff,B)[1].length!==2)throw Error("connected rank-one ribbon is annular");
    for(const Q of discSystems)readDeck(Q,B,Array(M).fill(-1));
  }
  return {st,byShape,rows};
}
const degreeSix=run([1,1,2,2,3,3]),degreeEight=run([1,1,1,1,4,4]);
if(Object.values(degreeSix.st).join()!=="10395,5760,34560,6048,5184,576,288,576,576"
 ||Object.values(degreeEight.st).join()!=="10395,4032,48384,5376,4608,0,768,4608,4608")
  throw Error("changed true unicyclic ribbon ledger");
console.log(JSON.stringify({degreeSix,degreeEight}));