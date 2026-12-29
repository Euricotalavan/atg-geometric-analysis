// Independent stars-and-bars, parity-constrained last column, row-kernel rank,
// simulate actual nonnegative once-pivot update on every ordered candidate.
const symbols="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
let comps={};
for(let n of [3,4,5]){
 let a=[];
 for(let i=0;i<n+3;i++)for(let j=i+1;j<n+3;j++)for(let k=j+1;k<n+3;k++){
  a.push([i,j-i-1,k-j-1,n+2-k].join(""));
 }
 comps[n]=a.sort();
}
function groups(menu){
 let ans=[],ends={};
 for(let c of comps[menu[menu.length-1]]){
  let p=[...c].map(x=>+x%2).join("");(ends[p]||(ends[p]=[])).push(c);
 }
 let pre=menu.slice(0,-1);
 function walk(i,p,s){
  if(i===pre.length){for(let c of ends[p.join("")]||[])ans.push(s+c);return;}
  for(let c of comps[pre[i]])walk(i+1,p.map((x,k)=>x^(+c[k]%2)),s+c);
 }
 walk(0,[0,0,0,0],"");return ans.sort();
}
function kernelFree(z){
 let h=[0,0,0,0];
 for(let j=0;j<6;j++)for(let i=0;i<4;i++)h[i]|=(+z[4*j+i]%2)<<j;
 let ss=[0];
 for(let x of h){let n=ss.length;for(let i=0;i<n;i++){let y=ss[i]^x;if(y===0)return false;ss.push(y);}}
 return true;
}
function witness(z){
 let M=Array.from({length:4},(_,i)=>Array.from({length:6},(_,j)=>+z[4*j+i]));
 for(let a=0;a<4;a++)for(let b=0;b<6;b++)if(M[a][b]===1){
  for(let u=0;u<4;u++)if(u!==a)for(let v=0;v<6;v++)if(v!==b && M[u][v]+M[u][b]*M[a][v]===1){
    // Require an original unit preserved by the exact update, as in A.
    if(M[u][v]===1)return symbols[6*a+b]+symbols[6*u+v];
  }
 }
 // Independently test residual weak pairs by computing whole reduced matrices.
 for(let a=0;a<4;a++)for(let b=0;b<6;b++)if(M[a][b]===1){
  let I=[0,1,2,3].filter(x=>x!==a),J=[0,1,2,3,4,5].filter(x=>x!==b);
  let N=I.map(i=>J.map(j=>M[i][j]+M[i][b]*M[a][j]));
  for(let v=0;v<J.length;v++)if(N.reduce((s,row)=>s+(row[v]&1),0)>0){
    for(let u=0;u<I.length;u++)if(N[u][v]===0)return symbols[6*a+b]+symbols[24+6*I[u]+J[v]];
  }
 }
 return "__";
}
let out=[];
for(let menu of [[[5,3],[3,3,3,3]]]){
 let left=groups(menu[0]),right=groups(menu[1]),rows=[],full=0,fail=0;
 for(let x of left){
  let code=[],w="",count=0,bad=0,weak=0;
  for(let y of right){
   let z=x+y,yes=kernelFree(z);code.push(+yes);
   if(yes){count++;let t=witness(z);if(t==="__")bad++;else if(symbols.indexOf(t[1])>=24)weak++;w+=t;}
  }
  let bits="";
  for(let i=0;i<code.length;i+=6){let a=0;for(let j=0;j<6&&i+j<code.length;j++)a+=code[i+j]*2**j;bits+=symbols[a];}
  rows.push([count,bad,bits,w,weak]);full+=count;fail+=bad;
 }
 out.push({menu,left,right,rows,full,fail});
}
return out;