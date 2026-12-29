// R732 independently build native cross-edge set and within-node pairings.
function choose(A,k){if(!k)return [[]];if(A.length<k)return [];return choose(A.slice(1),k-1).map(r=>[A[0],...r]).concat(choose(A.slice(1),k))}
function permutations(A){if(!A.length)return [[]];return A.flatMap((x,i)=>permutations(A.filter((_,j)=>j!==i)).map(r=>[x,...r]))}
function pairings(A){if(!A.length)return [[]];if(A.length%2)return [];let x=A[0];return A.slice(1).flatMap((y,j)=>pairings(A.filter((_,i)=>i&&i!==j+1)).map(r=>[[x,y],...r]))}
function run(deg){
 let n=deg[0],A=Array.from({length:n},(_,i)=>i),B=Array.from({length:8-n},(_,i)=>i+n),nd=x=>x<n?0:1,succ=x=>x<n?(x+1)%n:n+(x-n+1)%(8-n),raw=[],pass=[],cnt=[0,0,0];
 for(let k=0;k<=Math.min(A.length,B.length);k++)for(let a of choose(A,k))for(let b of choose(B,k))for(let p of permutations(b))for(let aa of pairings(A.filter(x=>!a.includes(x))))for(let bb of pairings(B.filter(x=>!b.includes(x)))){
  let m=Array(8).fill(-1),bands=[...aa,...bb,...a.map((x,i)=>[x,p[i]])];for(let [x,y] of bands){m[x]=y;m[y]=x}
  cnt[0]++;let key=m.join(","),stage=0;
  if(k){stage=1;cnt[1]++;let F=[],cap=Array(8).fill(-1);
   for(let s=0;s<8;s++)if(cap[s]<0){let path=[],x=s;while(cap[x]<0){cap[x]=F.length;path.push(x);x=succ(m[x])}if(x!==s)throw Error("cycle");F.push(path)}
   if(F.length===2&&F.every(r=>r.length===4)){stage=2;cnt[2]++;let edges=bands.map(([a,b])=>[Math.min(a,b),Math.max(a,b)]).sort((a,b)=>a[0]-b[0]).map(([a,b])=>[a,b,nd(a),nd(b),cap[a],cap[b]]);
     pass.push({key,m,F,edges,nativeLoops:aa.length+bb.length,dualLoops:edges.filter(x=>x[4]===x[5]).length});
   }
  }raw.push([key,stage]);
 }
 raw.sort((a,b)=>a[0].localeCompare(b[0]));pass.sort((a,b)=>a.key.localeCompare(b.key));return{deg,cnt,raw,pass};
}return [[6,2],[5,3],[4,4]].map(run);