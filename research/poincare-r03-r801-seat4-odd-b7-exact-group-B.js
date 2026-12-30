let labels=[0,1,2,3,4],x=[1,0,2],y=[0,2,1],map={0:0,2:5,4:4,6:1,8:2,10:3};
function det(M){if(!M.length)return 1;return M[0].reduce((s,v,j)=>s+v*(j%2?-1:1)*det(M.slice(1).map(r=>r.filter((_,i)=>i!==j))),0)}
function read(F,L,D,j,rare){let P=F.P.flat(),z=j===4?5:[3,7,9,11][j],s=0,rel=[];
function step(i){let t=i===-1?y[s]:x[s];if(i>=0&&i!==5&&t!==s){let g=(i+1)*(s===0?1:-1);if(rel.at(-1)===-g)rel.pop();else rel.push(g)}s=t}
function common(c){step(map[c.split(":").map(Number).find(n=>n%2===0)])}
let outer=P[z].slice();if(j===0)outer.reverse();for(let c of outer)common(c);
if(j===4){step(5);for(let c of outer.slice().reverse())common(c);step(4)}
else{let w=L.W[j+4];for(let p=0;p<=w.length;p++){if(rare.has((j+4)+"_"+p))step(-1);if(p<w.length)step(+w[p].split(":")[0])}step(D[j]);for(let p=w.length;p>=0;p--){if(rare.has((j+4)+"_"+p))step(-1);if(p>0)step(+w[p-1].split(":")[0])}for(let c of outer.slice().reverse())common(c);step(j===0?4:j)}
if(s!==0)throw Error("open");return rel
}
function sorted(R){return Object.keys(R).sort((a,b)=>a.localeCompare(b)).map(k=>[k,R[k]])}
let rows=[];for(let r of GEO.lower){let m=r.row.masks.reduce((s,z,j)=>s|(z<<(4*j)),0);for(let F of GEO.outer){if(F.key.rim.join()!==r.row.rim.join()||F.key.m!==m)continue;for(let L of r.lower)for(let z of L.rare){let rare=z.positiveRare.slice().sort(),rel=Array.from({length:5},(_,j)=>read(F,L,r.D,j,new Set(rare))),M=rel.map(w=>labels.map(g=>w.filter(q=>q===g+1).length-w.filter(q=>q===-g-1).length)),d=det(M);rows.push(JSON.stringify({key:F.key,D:r.D,outer:F.P,OR:sorted(F.R),inner:L.W,IR:sorted(L.R),rare,rel,M,d}))}}}
return rows.sort()
