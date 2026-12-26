// Exact finite-state replay of the local reduced-word junctions.
function run() {
  // [f,e]: f=0 (X),1 (Y); e in 1..4, 0 encoded absence.
  const fpair=(a,b)=>{
    if(!a||!b)return 0;
    if(a[0]===0&&a[1]===2&&b[0]===1&&b[1]===3)return 1;
    if(a[0]===1&&a[1]===2&&b[0]===0&&b[1]===3)return -1;
    return 0;
  };
  const inv=a=>a?[a[0],5-a[1]]:null;
  const S=f=>[null,...[1,2,3,4].map(e=>[f,e])];
  let mergeCount=0, mergeMax=0, mergeExample=null, mergeHist={};
  let crossCount=0,crossMax=0,singleCount=0,singleMax=0;
  let cancelledLostMax=0, doubleChangeCount=0, doubleChangeLostMax=0;
  for(let f=0;f<=1;f++){
    for(let u of S(f).slice(1))for(let v of S(f).slice(1)){
      let e=(u[1]+v[1])%5;if(e===0)continue; // maximal cancellation
      const m=[f,e];
      for(let t of S(1-f))for(let s of S(1-f))for(let r of S(1-f)){
        let L=fpair(t,m)-fpair(t,u),R=fpair(m,s)-fpair(v,s);
        let J=fpair(u,r)+fpair(inv(r),v);
        let diff=L+R-J;
        mergeCount++;mergeHist[diff]=(mergeHist[diff]||0)+1;
        if(Math.abs(diff)>mergeMax){mergeMax=Math.abs(diff);mergeExample={u,v,m,t,s,r,L,R,J,diff};}
        cancelledLostMax=Math.max(cancelledLostMax,Math.abs(J));
        if(Math.abs(L+R)===2){doubleChangeCount++;doubleChangeLostMax=Math.max(doubleChangeLostMax,Math.abs(J));}
        if(Math.abs(diff)>2||Math.abs(J)>1||Math.abs(L)>1||Math.abs(R)>1||
          (Math.abs(L+R)===2&&J!==0))throw Error("merge bound failed");
      }
    }
    for(let u of S(f).slice(1))for(let v of S(1-f).slice(1)){
      crossCount++;crossMax=Math.max(crossMax,Math.abs(fpair(u,v)));
      singleCount+=2;singleMax=Math.max(singleMax,Math.abs(fpair(u,v)),Math.abs(fpair(inv(v),u)));
    }
  }
  // No cancellation and no merge is a single cross pair; after cancellation
  // with only one survivor the deleted junction is likewise a single pair.
  if(mergeCount!==3000||mergeMax!==2||crossCount!==32||crossMax!==1||
     singleCount!==64||singleMax!==1||doubleChangeLostMax!==0)throw Error("register drift");
  const witness=[[[1,2],[0,3]],[[0,4],[1,3]]];
  const q=s=>s.slice(1).reduce((v,b,i)=>v+fpair(s[i],b),0);
  const gh=[[1,2],[0,2],[1,3]];
  const witnessDefect=q(gh)-q(witness[0])-q(witness[1]);
  if(witnessDefect!==2)throw Error("exact witness drift");
  return {status:"PASS",mergeCount,mergeMax,mergeHist,mergeExample,crossCount,crossMax,singleCount,singleMax,
          cancelledLostMax,doubleChangeCount,doubleChangeLostMax,witnessDefect};
}
module.exports={run};
