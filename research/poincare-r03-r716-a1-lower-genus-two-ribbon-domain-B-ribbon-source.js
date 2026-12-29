function calc(n){let m=n/2;function perm(a){if(a.length===0)return [[]];return a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[v,...p]))}
 let P=perm([...Array(m).keys()]),seen=new Map;for(let a of P)for(let b of P)for(let c of P){let M=Array(m*m).fill(0);for(let i=0;i<m;i++){M[i*m+a[i]]++;M[i*m+b[i]]++;M[i*m+c[i]]++}seen.set(M.join(""),M)}
 let hist={},mc=0,runs=0;for(let M of seen.values()){let es=[],V=Array.from({length:n},()=>[]);for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let k=0;k<M[i*m+j];k++){let e=es.length;es.push([i,m+j]);V[i].push(e);V[m+j].push(e)}
 let reached=Array(n).fill(false),q=[0];reached[0]=true;for(let i=0;i<q.length;i++)for(let e of V[q[i]]){let w=es[e][0]+es[e][1]-q[i];if(!reached[w]){reached[w]=true;q.push(w)}}if(q.length!==n)continue;mc++;
 let darts=[];for(let v=0;v<n;v++)for(let e of V[v])darts.push([v,e]);let key=(v,e)=>v*es.length+e;
 function rotations(v,R){if(v<n){for(let inv of [false,true])rotations(v+1,[...R,inv?[V[v][0],V[v][2],V[v][1]]:V[v]]);return;}let done=new Set,L=[];for(let [v,e] of darts){let len=0,w=v,h=e;while(!done.has(key(w,h))){done.add(key(w,h));let z=es[h][0]+es[h][1]-w;let idx=R[z].indexOf(h);w=z;h=R[z][(idx+1)%3];len++}if(len)L.push(len)}L.sort((a,b)=>a-b);let g=(2+n/2-L.length)/2,k=g+":"+L.join(",");hist[k]=(hist[k]||0)+1;runs++}
 rotations(0,[])
 }return{n,mc,runs,hist}}
