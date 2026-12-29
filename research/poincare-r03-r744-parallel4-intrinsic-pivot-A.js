// Actual marked parallel four-column geometric sufficient pivot register.
// Generate first-three/four coordinate weak compositions, parity by columns, Gaussian rank.
// Canonical first column sorted; among remaining columns with equal total, sort lex.
function run(g,ds){
 const C={};for(let j of new Set(ds)){let a=[];function rec(v,n){if(v.length===g-1){let x=v.concat(n),m=x.reduce((s,y,i)=>s|((y&1)<<i),0);a.push({x,m,k:x.join("")});return}for(let y=0;y<=n;y++)rec(v.concat(y),n-y)}rec([],j);C[j]=a}
 let by={};for(let v of C[ds.at(-1)])(by[v.m]||(by[v.m]=[])).push(v);
 let B=C[ds[0]].filter(v=>v.x.every((y,i)=>i===0||v.x[i-1]<=y));
 function rank(cols){let bas=[],r=0;for(let a of cols){let x=a.m;for(let j=g-1;j>=0;j--)if(x>>j&1){if(bas[j])x^=bas[j];else{bas[j]=x;r++;break}}}return r}
 function search(M){let r=M.length,n=M[0].length;if(r<=2)return "";
  if(r===3)for(let j=0;j<n;j++)if(M.some(R=>R[j]&1))for(let i=0;i<r;i++)if(M[i][j]===0)return "w"+i+j;
  for(let i=0;i<r;i++)for(let j=0;j<n;j++)if(M[i][j]===1){
   let N=M.flatMap((R,u)=>u===i?[]:[R.flatMap((x,v)=>v===j?[]:[x+M[u][j]*M[i][v]])]);
   let w=search(N);if(w!==null)return ""+i+j+w;
  }return null;
 }
 let domain=0,full=0,fail=0,strong=0,weak=0,raw=[];
 function add(cols){domain++;if(rank(cols)!==3)return;full++;let M=Array.from({length:g},(_,i)=>cols.map(c=>c.x[i])),w=search(M);if(w===null)fail++;else if(w.includes("w"))weak++;else strong++;raw.push([cols.map(c=>c.k).join(""),w]);}
 function go(i,cols,m){
  if(i===3){for(let v of by[m]||[])if(!(ds[i]===ds[i-1]&&i>1&&v.k<cols[i-1].k))add(cols.concat(v));return}
  for(let v of C[ds[i]])if(!(ds[i]===ds[i-1]&&i>1&&v.k<cols[i-1].k))go(i+1,cols.concat(v),m^v.m)
 }
 for(let f of B)go(1,[f],f.m);
 return {g,ds,first:B.length,domain,full,fail,strong,weak,raw};
}
let out=[];for(let g of [4,5])for(let ds of [[6,4,3,3],[5,5,3,3],[4,4,4,4]])out.push(run(g,ds));return out;