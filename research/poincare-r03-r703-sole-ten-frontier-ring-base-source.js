// R703 exact normalization of all 36 sole-ten external rows into the two-cap ring.
// Input arrays are the exact R702 external-survivor and lower registries.
function run(rows,low){
 const out=[],hist={};
 for(const o of rows){
  const L=low.find(x=>x.mi===o.mi&&x.mask===o.mask);if(!L)throw Error("lower key");
  const vv=[];L.M.forEach((r,i)=>r.forEach((n,j)=>{for(let k=0;k<n;k++)vv.push(i,j+3)}));
  let [B,C]=L.BC;
  const S=B.filter(d=>C.includes(d^1));if(S.length!==1)throw Error("shared side count");
  const i0=B.indexOf(S[0]),j0=C.indexOf(S[0]^1);
  B=B.slice(i0).concat(B.slice(0,i0));C=C.slice(j0).concat(C.slice(0,j0));
  const norm=k=>k<4?(k-i0+4)%4:4+(k-4-j0+4)%4;
  const b=B.map(d=>vv[d]),c=C.map(d=>vv[d]);
  if(b[0]!==c[1]||b[1]!==c[0]||new Set([...b,...c]).size!==6)throw Error("B/C vertex roster");
  const h=o.h.map(e=>e.slice().sort((a,b)=>a-b)),eq=(a,b)=>h.some(e=>e[0]===Math.min(a,b)&&e[1]===Math.max(a,b));
  const h1=eq(b[0],b[1])&&eq(b[2],b[3])&&eq(c[2],c[3]);
  const h2=(eq(b[2],c[2])&&eq(b[3],c[3]))||(eq(b[2],c[3])&&eq(b[3],c[2]));
  if(!h1||!h2||h.length!==5||h.some(([a,b])=>a===b))throw Error("upper ring");
  const paths=[];
  for(let k=0;k<8;k++)if(k<o.p[k]){
    let j=o.p[k],edge=18+k,W=o.witness.filter(x=>x.edges.includes(edge));
    if(W.length!==1)throw Error("unique touched component");
    let t=W[0],e=t.edges.indexOf(edge);
    if(t.edges.length!==1||t.allowed.length!==1||t.allowed[0].target.join(",")!=="4,4")throw Error("path component");
    const a=[norm(k),norm(j)].sort((a,b)=>a-b);paths.push([...a,t.f,t.allowed[0].vals[e]]);
  }
  paths.sort((a,b)=>a[0]-b[0]);
  const sig=JSON.stringify(paths),want="[[0,4,2,2],[1,3,3,1],[2,6,3,1],[5,7,3,1]]";
  if(sig!==want)throw Error("M2 ring");
  hist[sig]=(hist[sig]||0)+1;
  out.push({mi:o.mi,mask:o.mask,j:o.j,pair:o.pair,origin:[i0,j0],B,C,b,c,h,paths,cross:eq(b[2],c[2])?0:1});
 }
 return {hist,out};
}
return run;