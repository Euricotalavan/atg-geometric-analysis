// Enumerate four low columns; fifth column arbitrary positive support/parity only.
function comps(n,k){if(k===1)return [[n]];let a=[];for(let i=0;i<=n;i++)for(let q of comps(n-i,k-1))a.push([i,...q]);return a}
function mask(x){return x.reduce((s,v,i)=>s|((v%2)<<i),0)}
function rank(p){let s=0,R=[];for(let m of p){let z=m;while(z){let i=31-Math.clz32(z);if(R[i])z^=R[i];else{R[i]=z;s++;break}}}return s}
function cs(max){let all=[];for(let i=0;i<=max;i++)for(let x of comps(i,5)){let p=mask(x);if(p&&x.filter(v=>v).length>1)all.push({x,p,t:i,hit:x.reduce((s,v,i)=>s|(+(v>0)<<i),0)})}return all}
function quick(C){let T=C.map(x=>x.t);for(let j=0;j<4;j++)for(let i=0;i<5;i++)if(C[j].x[i]===1){let Q=[];for(let k=0;k<4;k++)if(k!==j)Q.push(T[k]+(T[j]-2)*C[k].x[i]);Q.sort((a,b)=>a-b);if(Q[1]<=3||Q[1]<=4&&Q[2]<=5)return true}return false}
function solve(M,H){let g=M.length,T=M[0].map((_,j)=>M.reduce((a,r)=>a+r[j],0));if(g<=2)return true;if(g===3&&T.some((v,j)=>j!==H&&v<=6))return true;if(g===3&&M.some(r=>r.some((v,j)=>j!==H&&v<=1)))return true;
function drop(i,j){return [M.filter((_,k)=>k!==i).map(r=>r.filter((_,k)=>k!==j)),j===H?-1:(j<H?H-1:H)]}
for(let i=0;i<g;i++)if(M[i].filter(x=>x).length===1){let j=M[i].findIndex(x=>x);if(solve(...drop(i,j)))return true}
for(let j=0;j<g;j++)if(M.filter(r=>r[j]).length===1){let i=M.findIndex(r=>r[j]);if(solve(...drop(i,j)))return true}
for(let i=0;i<g;i++)for(let j=0;j<g;j++)if(j!==H&&M[i][j]===1){let N=M.flatMap((r,k)=>k===i?[]:[r.flatMap((v,l)=>l===j?[]:[l===H?+(!!v||!!r[j]&&!!M[i][l])*2:v+r[j]*M[i][l]])]);if(solve(N,j<H?H-1:H))return true}return false}
let out=[];
for(let bound of[[3,3,4,5],[3,3,3,6]]){let C=bound.map(cs),fail=new Set;for(let a of C[0].filter(x=>x.x.every((v,i)=>!i||v>=x.x[i-1])))for(let b of C[1]){if(rank([a.p,b.p])<2)continue;for(let c of C[2]){if(rank([a.p,b.p,c.p])<3)continue;for(let d of C[3]){if((a.hit|b.hit|c.hit|d.hit)!==31||rank([a.p,b.p,c.p,d.p])<4)continue;if(!quick([a,b,c,d]))fail.add(Array.from({length:5},(_,i)=>[a,b,c,d].map(x=>x.x[i]).join("")).sort().join(""))}}}
let list=[];for(let k of [...fail].sort()){let M=k.match(/.{4}/g).map(s=>[...s].map(Number)),P=M[0].map((_,j)=>mask(M.map(r=>r[j]))),statuses=[],bad=[];for(let z=0;z<3**5;z++){let x=z,h=[];for(let i=0;i<5;i++){h.push([0,2,3][x%3]);x=Math.floor(x/3)}if(rank(P.concat(mask(h)))!==5)continue;let key=h.join("");statuses.push(key);if(!solve(M.map((r,i)=>r.concat(h[i])),4))bad.push(key)}list.push({k,statusCount:statuses.length,bad})}
out.push({bound,list})}return out;