// Exact finite necessary row register of actual triangular G_A faces in K4+doubled matching.
// 0,1 and 2,3 are the two doubled matching edges. Face i misses vertex i.
// A selected endpoint crossings are actual counts of the two endpoint occurrences of each hidden side.
const pairings=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const faces=Array.from({length:4},(_,i)=>{const a=[0,1,2,3].filter(x=>x!==i);return [[a[0],a[1]],[a[1],a[2]],[a[2],a[0]]]});
const matching=[[0,1],[2,3]];
function rank(xs){let m=[...xs],r=0;for(let k=3;k>=0;k--){let a=m.findIndex((v,i)=>i>=r&&((v>>k)&1));if(a>=0){[m[a],m[r]]=[m[r],m[a]];for(let j=0;j<m.length;j++)if(j!==r&&((m[j]>>k)&1))m[j]^=m[r];r++;}}return r;}
function pairCols(U,V,p) {return U.map((u,i)=>{let v=V[p[i]],c=[0,0,0,0];for(let x of [...u,...v])c[x]++;return {c,mask:c.reduce((m,x,j)=>m+((x%2)<<j),0)};});}
function cols(P,a,b){return P.flatMap(([i,j],k)=>pairCols(faces[i],faces[j],k?a:b));}
function chosen(P,cs) {
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  if(matching.some(p=>p.includes(i)&&p.includes(j)))continue; // selected pair must be a SINGLE edge
  let comp=[0,1,2,3].filter(x=>x!==i&&x!==j);
  if(P.some(p=>p.includes(comp[0])&&p.includes(comp[1])))continue; // actual two adjacent hex feet unpaired
  for(let [u,v] of [[i,j],[j,i]]){
   let p=cs.findIndex(x=>x.c[u]===1&&x.c[v]===0);
   if(p<0)continue;
   let q=cs.findIndex((x,k)=>k!==p&&x.c[v]===1);
   if(q>=0)return {selected:[u,v],pivots:[p,q]};
  }
 }
 return null;
}
const broad=[];
for(let P of pairings)for(let a of perms)for(let b of perms){let C=cols(P,a,b),r=rank(C.map(x=>x.mask)),choice=chosen(P,C);broad.push({P,a,b,r,choice,counts:C.map(x=>x.c)});}
// Coupled self-pair label register. B hex faces miss 2,3 and have C sides C0,C1,C2.
// C0 is square digon at doubled 01; C1 misses A0, C2 misses A1.
// C hex faces miss 0,1 and have B sides B0,B1,B2; B0 square digon at doubled 23.
const B1=[[0,1],[1,3],[0,3]],B2=[[0,1],[1,2],[0,2]];
const C1=[[2,3],[1,3],[1,2]],C2=[[2,3],[0,3],[0,2]];
const fixed=p=>p.filter((x,i)=>x===i).length;
const self=[];
for(let p of perms)for(let q of perms){let C=[...pairCols(B1,B2,p),...pairCols(C1,C2,q)],r=rank(C.map(x=>x.mask));self.push({p,q,r,pFixed:fixed(p),qFixed:fixed(q),counts:C.map(x=>x.c)});}
const summary={broadRows:broad.length,broadRanks:{},rank3Missing:broad.filter(x=>x.r===3&&!x.choice).length,selfRows:self.length,selfNo3cycleLowRank:self.filter(x=>x.pFixed>0&&x.qFixed>0&&x.r<3)};
for(let x of broad)summary.broadRanks[x.r]=(summary.broadRanks[x.r]||0)+1;
if(summary.broadRows!==108||summary.rank3Missing!==0||summary.selfRows!==36||summary.selfNo3cycleLowRank.length!==4)throw Error("register check failed");
return {summary,broad,self};
