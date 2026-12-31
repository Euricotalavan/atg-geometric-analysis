return function(I){
function solve({name,ar,br}){
let m=ar.length,N=br.map((_,i)=>i).sort((i,j)=>br[i]-br[j]),A=br[m-1],F=Array(m).fill(m),J=Array(m).fill(-1);
for(let j=0;j<m-1;j++)for(let p of [j,j+1]){F[p]=Math.min(F[p],br[j]);J[p]=Math.max(J[p],br[j]);}
function adj(h){let E=Array.from({length:m-1},()=>[]);for(let p=0;p<m;p++){for(let [t,d] of [[F[p]-1,"F"],[J[p],"B"]])if(t>=0&&t<m-1&&t!==A&&t+1!==A&&(d==="F"?t>=h&&ar[p]>t:t<=h&&ar[p]<t))E[t].push([p,d]);}return E;}
function max(E,start,used){let M=Array(m).fill(-1);function dfs(t,seen){for(let [p]of E[t])if(!used[p]&&!seen[p]){seen[p]=1;if(M[p]===-1||dfs(M[p],seen)){M[p]=t;return true}}return false}let n=0;for(let t=start;t<m-1;t++)if(dfs(t,Array(m).fill(false)))n++;return n}
let scores=[],best=-1,bh=0;for(let h=0;h<m-1;h++){let v=max(adj(h),0,[]);scores.push(v);if(v>best){best=v;bh=h}}
let E=adj(bh),used=Array(m).fill(false),pairs=[],rem=best;for(let t=0;t<m-1;t++){for(let [p,tag]of E[t])if(!used[p]&&rem){used[p]=true;if(max(E,t+1,used)>=rem-1){pairs.push({t,p,tag,j:N[t],k:N[t+1],r:ar[p]});rem--;break}used[p]=false}}
if(rem)throw Error("incomplete");return{name,m,A,F,J,scores,best:{h:bh,n:best,pairs}};
}
return I.cases.map(solve)
}