// Independent stars/bars gap generation, complete row-subset span rank,
// explicit stack of actual nonnegative geometric pivot states.
function solve(g,ds){
 let C={};for(let n of new Set(ds)){
  let a=[];function bars(k,last,v){if(k===g-1){let t=[-1,...v,n+g-1],s="";for(let j=0;j<g;j++)s+=t[j+1]-t[j]-1;a.push(s);return}
   for(let i=last+1;i<n+k+1;i++)bars(k+1,i,v.concat(i));
  }bars(0,-1,[]);C[n]=a.sort();
 }
 let mask=s=>[...s].reduce((m,x,i)=>m|(Number(x)%2<<i),0),lookup={};for(let c of C[ds[3]])(lookup[mask(c)]||(lookup[mask(c)]=[])).push(c);
 let first=C[ds[0]].filter(x=>[...x].sort().join("")===x);
 function rowrank(M){let S=new Set([0]);for(let R of M){let h=R.reduce((s,v,i)=>s|((v&1)<<i),0);for(let x of [...S])S.add(x^h)}return Math.log2(S.size)}
 function next(M,a,b){let I=M.map((_,i)=>i).filter(i=>i!==a),J=M[0].map((_,j)=>j).filter(j=>j!==b);return I.map(i=>J.map(j=>M[i][j]+M[i][b]*M[a][j]))}
 function witness(M){
  let stack=[{M,w:""}];while(stack.length){let {M:P,w}=stack.pop(),r=P.length,n=P[0].length;
   if(r===2)return w;
   if(r===3)for(let v=0;v<n;v++){let x=P.map(row=>row[v]);if(x.some(z=>z%2===1)){let u=x.indexOf(0);if(u>=0)return w+"w"+u+v}}
   for(let a=r-1;a>=0;a--)for(let b=n-1;b>=0;b--)if(P[a][b]===1)stack.push({M:next(P,a,b),w:w+a+b});
  }return null
 }
 let domain=0,full=0,fail=0,strong=0,weak=0,raw=[];
 for(let a of first)for(let b of C[ds[1]])for(let c of C[ds[2]]){
  if(ds[1]===ds[2]&&b>c)continue;
  for(let d of lookup[mask(a)^mask(b)^mask(c)]||[]){
   if(ds[2]===ds[3]&&c>d)continue;
   let key=a+b+c+d;domain++;let M=Array.from({length:g},(_,i)=>[+a[i],+b[i],+c[i],+d[i]]);
   if(rowrank(M)!==3)continue;full++;let w=witness(M);
   if(w===null)fail++;else if(w.includes("w"))weak++;else strong++;
   raw.push([key,w]);
  }
 }
 return {g,ds,first:first.length,domain,full,fail,strong,weak,raw};
}
let out=[];for(let g of [4,5])for(let ds of [[6,4,3,3],[5,5,3,3],[4,4,4,4]])out.push(solve(g,ds));return out;