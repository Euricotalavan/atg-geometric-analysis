// actual row-count sufficient recursion; initial parity domain only.
function rankMasks(a){let p=[],r=0;for(let z of a)while(z){let k=31-Math.clz32(z);if(p[k])z^=p[k];else{p[k]=z;r++;break}}return r}
function cycles(n,E){let out=[];for(let m=0;m<1<<E.length;m++){let p=0;E.forEach(([a,b],i)=>{if((m>>i)&1)p^=(1<<a)^(1<<b)});if(!p)out.push(m)}return out}
function bridge(n,E,j){let[a,b]=E[j],v=new Set([a]),Q=[a];for(let x of Q)for(let[k,[u,w]]of E.entries()){if(k===j)continue;let t=x===u?w:x===w?u:-1;if(t>=0&&!v.has(t)){v.add(t);Q.push(t)}}return v.has(b)?null:v}
function contract(V,E,j,t){let[a,b]=E[j];if(a===b)throw "loop";let W=V.slice();W[a]=t;W.splice(b,1);return[W,E.filter((_,i)=>i!==j).map(([u,w])=>{let f=z=>{z=z===b?a:z;return z>b?z-1:z};return[f(u),f(w)]})]}
let memo=new Map,calls=0;function solve(V,E,M){calls++;let g=M.length,h=E.length;if(!h)return true;let hb=V.every(v=>v<2);if(hb&&g<=2)return true;let key=JSON.stringify([V,E,M]);if(memo.has(key))return memo.get(key);let sum=M[0]?.map((_,j)=>M.reduce((a,r)=>a+r[j],0))??E.map(()=>0),B=E.map((_,j)=>bridge(V.length,E,j));let gside=S=>{let n=S.size,e=E.filter(([a,b])=>S.has(a)&&S.has(b)).length;return[...S].reduce((a,v)=>a+ +(V[v]>0),0)+e-n+1};
if(hb&&g===3&&E.some((_,j)=>{let s=B[j],essential=!s||gside(s)>0&&g-gside(s)>0;if(!essential)return false;return sum[j]<=6||M.some(r=>!r[j])}))return true;
function done(x){memo.set(key,x);return x}const omit=(a,b)=>M.filter((_,i)=>i!==a).map(r=>r.filter((_,j)=>j!==b)),deledge=b=>E.filter((_,j)=>j!==b);
// Separating single-support/trivial-word sphere split if both true HB factors already small (or g3 true short).
if(hb)for(let[j,S]of B.entries())if(S&&M.filter(r=>r[j]>0).length<=1){let a=gside(S),b=g-a;function small(T,c){if(c<=2)return true;if(c!==3)return false;let V0=[...T],map=new Map(V0.map((v,i)=>[v,i])),ids=E.flatMap(([u,v],k)=>k!==j&&T.has(u)&&T.has(v)?[k]:[]),E0=ids.map(k=>E[k].map(v=>map.get(v)));for(let[k,l]of ids.entries()){if(sum[l]>6)continue;let A=bridge(V0.length,E0,k);if(!A)return true;let e=E0.filter(([u,v])=>A.has(u)&&A.has(v)).length,gen=[...A].reduce((q,i)=>q+ +(V[V0[i]]>0),0)+e-A.size+1;if(gen>0&&gen<c)return true}return false}if(small(S,a)&&small(new Set(V.map((_,i)=>i).filter(i=>!S.has(i))),b))return done(true)}
// Ball contractions are genuine actual available edge choices.
for(let[j,[a,b]]of E.entries())if(a!==b&&(!V[a]||!V[b])){let [W,Q]=contract(V,E,j,V[a]+V[b]);if(solve(W,Q,M.map(r=>r.filter((_,k)=>k!==j))))return done(true)}
// Nonsep singleton support, relative primitive meridian replacement.
for(let[j,S]of B.entries())if(!S){let I=M.flatMap((r,i)=>r[j]>0?[i]:[]);if(I.length===1){if(M[I[0]][j]%2===0)return done(true);if(solve(V,deledge(j),omit(I[0],j)))return done(true)}}
// Unit actual pivot.
for(let i=0;i<g;i++)for(let j=0;j<h;j++)if(M[i][j]===1){if(B[j])return done(true);let N=M.flatMap((r,k)=>k===i?[]:[r.flatMap((v,l)=>l===j?[]:[v+r[j]*M[i][l]])]);if(solve(V,deledge(j),N))return done(true)}
// Unique-support row exact2 transfer.
for(let i=0;i<g;i++){let J=M[i].flatMap((v,j)=>v>0?[j]:[]);if(J.length!==1||M[i][J[0]]!==2)continue;let j=J[0],[a,b]=E[j];if(a===b){if(!V[a])return done(true);let W=V.slice();W[a]=2;if(solve(W,deledge(j),omit(i,j)))return done(true)}else{if(!V[a]&&!V[b])return done(true);let [W,Q]=contract(V,E,j,V[a]&&V[b]?2:0);if(solve(W,Q,omit(i,j)))return done(true)}}
// Zero row: universal chamber location, choose contraction later.
for(let i=0;i<g;i++)if(M[i].every(x=>!x)){if(!V.some(x=>x))return done(true);let N=M.filter((_,k)=>k!==i);if(V.every((v,k)=>{if(!v)return true;let W=V.slice();W[k]=0;return solve(W,E,N)}))return done(true);break}
return done(false)}
function comb(n,k){if(k===1)return Array.from({length:n+1},(_,i)=>[i]);let o=[];for(let i=0;i<=n;i++)for(let q of comb(n-i,k-1))o.push([i,...q]);return o}
let compCache=new Map;function combos(n,k){let s=n+","+k;if(!compCache.has(s))compCache.set(s,comb(n,k));return compCache.get(s)}
let out=[];for(let [key,labels]of regs){let [n,g,b,E0]=JSON.parse(key);let E=E0.map(q=>q.slice(0,2)),lim=E0.map(q=>q[2]),P=cycles(n,E),V=Array(n).fill(1),stat={q:0,domain:0,fail:0},fail=[],seen=new Set,M=Array.from({length:g},()=>Array(E.length).fill(0));memo=new Map;calls=0;
function goRow(j){if(j===E.length){let s=M.map(r=>r.join("")).sort().join("");if(seen.has(s))return;seen.add(s);stat.domain++;let Q=s.match(new RegExp(".{"+E.length+"}","g")).map(r=>[...r].map(Number));if(!solve(V,E,Q)){stat.fail++;fail.push(s)}return}let t=M.reduce((a,r)=>a+(r[j]&1),0),n=Math.floor((lim[j]-t)/2);if(n<0)return;let par=M.map(r=>r[j]&1);for(let q of combos(n,g)){for(let i=0;i<g;i++)M[i][j]=par[i]+2*q[i];goRow(j+1)}}
function pm(a,start){if(a.length===g){if(rankMasks(a)!==b)return;stat.q++;for(let i=0;i<g;i++)for(let j=0;j<E.length;j++)M[i][j]=(a[i]>>j)&1;goRow(0);return}for(let k=start;k<P.length;k++)pm(a.concat(P[k]),k)}pm([],0);out.push({key,n:labels.length,domain:stat.domain,keys:[...seen].sort().join(""),fail:fail.sort()})}return out;