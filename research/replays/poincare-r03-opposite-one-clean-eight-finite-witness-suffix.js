
function exactClosedWitness(C,old,tag,aI,bI){
 const names=[...C.A.flat()].sort(), ix=new Map(names.map((x,i)=>[x,i])), bank=new Map(C.A.flatMap((a,i)=>a.map(s=>[s,i])));
 const W=C.B.map((B,i)=>B.map(s=>{
   const a=4*ix.get(s);
   ck(C.R[a]===a+2||C.R[a]===a+3,"literal actual selected and retained crossing orientations");
   return (C.R[a]===a+2?1:-1)*(1+bank.get(s));
 }));
 ck(W.length===3&&W[0].length===9&&W.slice(1).every((a,i)=>eq(a,old[i])),"all three genuine closed B meridian words in the same A basis");
 for(const [j,w] of W.entries()){
   const e=[1,2,3].map(t=>w.reduce((s,x)=>s+(x===t)-(x===-t),0));
   ck(e.every((x,i)=>x===C.M[i][j]),"actual three signed exponent columns before finite witness");
 }
 const [m,n]=tag.split(":"),wide7=n==="012"?[1,11]:[23,43],wide13=n==="012"?[12,19]:[18,35],
   narrow=m==="012"?[143,152]:[20,67],A=narrow.indexOf(aI);
 ck(A>=0&&(wide7.includes(bI)!==wide13.includes(bI)),"literal remaining actual labels for finite marked witnesses");
 const p=wide7.includes(bI)?7:13;
 let G;
 if(p===7){
   G=A===0?[[0,2,3,4],[2,2,3,0],[0,1,6,3]]:m==="012"?
     [[3,2,3,0],[0,1,6,3],[0,2,3,5]]:[[3,2,3,0],[2,2,3,0],[3,6,1,0]];
 }else{
   G=A===0?[[4,12,1,0],[5,11,7,0],[2,3,12,12]]:m==="012"?
     [[0,1,12,4],[2,3,12,12],[0,2,6,5]]:[[0,1,12,4],[5,11,7,0],[1,3,12,11]];
 }
 const md=x=>(x%p+p)%p, cp=B=>{const T=B.map(md),v=T.find(x=>x!==0);return v<=p/2?T:T.map(x=>md(-x));},
  det=B=>md(B[0]*B[3]-B[1]*B[2]),
  mul=(A,B)=>cp([A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]]),
  iv=A=>cp([A[3],-A[1],-A[2],A[0]]),I=[1,0,0,1], id=I.join();
 ck(G.every(v=>det(v)===1),"exact SL2 lift determinant one in actual three old generators");
 const vals=W.map(w=>w.reduce((s,x)=>mul(s,x>0?G[x-1]:iv(G[-x-1])),I));
 ck(vals.every(t=>t.join()===id),"literal actual three meridian relations vanish in PSL2");
 const S=new Set([id]),Q=[I];
 for(const a of Q)for(const b of G){
   const v=mul(a,b),k=v.join();if(!S.has(k)){S.add(k);Q.push(v);}
 }
 ck(Q.length===p*(p*p-1)/2&&Q.length>120,"entire genuine projective target by exact positive-generator closure");
 return {p,matrices:G,words:W,values:vals,size:Q.length};
}
function closeFinite8(input){
 const report={};
 for(const [tag,z] of Object.entries(input.targets)){
   const left=z.leftRows,rows=[],counts={7:0,13:0};
   ck(left.length===8,"all eight actual remaining marked settings in this traversal");
   for(const {aI,bI,pI,nn} of left){
     const row=z.allRows.find(s=>s.aI===aI&&s.bI===bI&&s.pI===pI&&eq(s.nn,nn));
     ck(row&&row.rank===2&&row.C.faces===25,"exact surviving full closed Heegaard ribbon");
     const w=exactClosedWitness(row.C,row.W,tag,aI,bI);counts[w.p]++;rows.push({aI,bI,pI,nn,...w});
   }
   ck(counts[7]===4&&counts[13]===4,"four actual signed rows for each target per traversal");
   report[tag]={counts,rows};
 }
 return report;
}
return closeFinite8(closedInput);
