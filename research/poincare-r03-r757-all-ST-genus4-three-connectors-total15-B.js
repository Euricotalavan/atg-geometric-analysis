
const sum=a=>a.reduce((x,y)=>x+y,0),arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)),cmp=(a,b)=>JSON.stringify(a)<JSON.stringify(b)?-1:JSON.stringify(a)>JSON.stringify(b)?1:0;
function connected(n,E){let q=[0],S=new Set(q);for(let u of q)for(let[a,b]of E){let v=a===u?b:b===u?a:-1;if(v>=0&&!S.has(v)){S.add(v);q.push(v)}}return S.size===n}
function perm(a){if(!a.length)return[[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(z=>[x,...z]))}
function graphs(){let O=[];for(let n=1;n<=4;n++){let poss=[];for(let a=0;a<n;a++)for(let b=a;b<n;b++)poss.push([a,b]);let seen=new Set;function rec(L,j){if(L.length===3){if(!connected(n,L))return;let key=perm(arr(n,i=>i)).map(p=>JSON.stringify(L.map(e=>e.map(i=>p[i]).sort((a,b)=>a-b)).sort(cmp))).sort()[0];if(seen.has(key))return;seen.add(key);O.push({n,E:JSON.parse(key)});return}for(let i=j;i<poss.length;i++)rec(L.concat([poss[i]]),i)}rec([],0)}return O}
function rank(rows){let b=Array(3).fill(0),r=0;for(let x of rows){let z=x.reduce((a,v,i)=>a|((v&1)<<i),0);for(let i=2;i>=0;i--)if(z>>i&1){if(b[i])z^=b[i];else{b[i]=z;r++;break}}}return r}
function independent(n,E,J){return connected(n,E.filter((_,i)=>!J.includes(i)))}
function contract(n,E,b){let[a,c]=E[b],L=E.filter((_,i)=>i!==b);if(a===c)return{n,E:L};let ids=arr(n,i=>i).filter(i=>i!==c),map=i=>ids.indexOf(i===c?a:i);return{n:n-1,E:L.map(e=>e.map(map))}}
function g3(G,M){if(M.some(row=>row.some(x=>x<=1)))return true;let C=arr(2,j=>sum(M.map(r=>r[j])));if(C.some((c,j)=>!independent(G.n,G.E,[j])&&(c<=8||M.some(r=>r[j]<=2))))return true;if(Math.min(...C)<=7&&Math.max(...C)<=8)return true;if(G.n===1&&C.every(c=>c<=8))return true;return false}
function remove(M,i,j){return M.filter((_,k)=>k!==i).map(r=>r.filter((_,l)=>l!==j))}
function solve(G,M){let{n,E}=G,C=arr(3,j=>sum(M.map(r=>r[j]))),R=M.map(sum),non=arr(3,j=>independent(n,E,[j]));
for(let i=0;i<4;i++)if(R[i]===0){if(n===1&&sum(C)<=22)return"zero-ball";if(n>1){let ok=arr(n,v=>E.some(([a,b],j)=>a!==b&&(a===v||b===v)&&g3(contract(n,E,j),remove(M,i,j))));if(ok.every(Boolean))return"zero-annex"}}
for(let i=0;i<4;i++){let J=arr(3,j=>j).filter(j=>M[i][j]>0);if(J.length===1){let j=J[0];if(g3(contract(n,E,j),remove(M,i,j)))return"row-singleton"}}
for(let j=0;j<3;j++){let I=arr(4,i=>i).filter(i=>M[i][j]>0);if(non[j]&&I.length===1&&C[j]%2===1){if(g3({n,E:E.filter((_,k)=>k!==j)},remove(M,I[0],j)))return"col-singleton"}}
for(let i=0;i<4;i++)for(let j=0;j<3;j++)if(M[i][j]===1&&non[j]){let N=M.filter((_,k)=>k!==i).map(r=>r.map((x,l)=>x+r[j]*M[i][l]).filter((_,l)=>l!==j));if(g3({n,E:E.filter((_,k)=>k!==j)},N))return"unit"}
for(let j=0;j<3;j++)if(non[j]){let I=arr(4,i=>i).filter(i=>M[i][j]===0);for(let a=0;a<I.length;a++)for(let b=a+1;b<I.length;b++){if([I[a],I[b]].some(i=>arr(3,k=>k).some(k=>k!==j&&M[i][k]<=1)))return"weak21"}}
for(let j=0;j<3;j++)for(let k=j+1;k<3;k++)if(independent(n,E,[j,k])){let I=arr(4,i=>i).filter(i=>M[i][j]===0&&M[i][k]===0);if(I.length>=2)return"weak22";if(I.length&&C[j]<=7&&C[k]<=7)return"weak12"}
if(independent(n,E,[0,1,2])&&R.includes(0)&&sum(C)<=22)return"weak13";
return"remain"}
const keyM=(M,k)=>M.slice().sort((a,b)=>cmp(a,b)).flat().map(x=>x.toString(36)).join("")+k+";";const normHist=h=>Object.fromEntries(Object.entries(h).sort((a,b)=>a[0]<b[0]?-1:1));

const E0=[[[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,1]],[[0,0],[0,1],[0,1]],[[0,0],[0,1],[1,1]],[[0,1],[0,1],[0,1]],[[0,0],[0,1],[0,2]],[[0,0],[0,1],[1,2]],[[0,1],[0,1],[0,2]],[[0,1],[0,2],[1,2]],[[0,1],[0,2],[0,3]],[[0,1],[0,2],[1,3]]];
let out=[];
function* cols(left,prev){let Q=[];function* rec(i,b){if(i===4){yield Q.slice();return}let min=i&&prev.every(P=>P[i]===P[i-1])?Q[i-1]:0;for(let k=min;k<=b;k++){Q[i]=k;yield*rec(i+1,b-k)}}yield*rec(0,left)}
for(let E of E0){let n=1+Math.max(...E.flat()),G={n,E},beta=4-n,count=0,hist={},keys=[],res=[];
for(let a of cols(T,[]))for(let b of cols(T-sum(a),[a]))for(let c of cols(T-sum(a)-sum(b),[a,b])){let M=arr(4,i=>[a[i],b[i],c[i]]);if(rank(M)!==beta)continue;if(M.some(v=>{let p=arr(n,()=>0);E.forEach(([x,y],j)=>{p[x]^=v[j]&1;p[y]^=v[j]&1});return p.some(Boolean)}))continue;count++;let k=solve(G,M);hist[k]=(hist[k]||0)+1;keys.push(keyM(M,k));if(k==="remain"&&res.length<2000)res.push(M)}
out.push({...G,beta,count,hist:normHist(hist),digest:hash(keys.sort().join("")),res})}return out;