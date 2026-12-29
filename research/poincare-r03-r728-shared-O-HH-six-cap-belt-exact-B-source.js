// Independent direct (inside slot, selected point) sector-cycle replay.
const lower=man.lower;
const v=x=>Math.floor(x/3),k=x=>x%3,sl=(w,i)=>3*w+i;
const trans=(x,j,y)=>sl(v(y),(k(y)+3-(j-k(x)+3)%3)%3);
const caps=man.F.map(f=>f.map(e=>sl(v(e),(k(e)+2)%3))),C=new Map(caps.flatMap((c,i)=>c.map(x=>[x,i])));
const oct=caps.filter(c=>c.length===8).flat().sort((a,b)=>a-b);
const sk=f=>f.slice().sort((a,b)=>a-b).join(",");
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const sortcyc=F=>F.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
function sectorGraph(I,M){let h0=new Map,h1=new Map;for(let x of I)for(let j=0;j<3;j++)if(j!==k(x)){let s=3*x+j,e=sl(v(x),3-k(x)-j),d=lower[e],x1=trans(e,k(x),d),j1=trans(e,j,d),m=M[x];h0.set(s,3*x1+k(j1));h1.set(s,3*m+k(trans(x,j,m)))}
 let F=[],seen=new Set;for(let a of h0.keys())if(!seen.has(a)){let f=[],s=a;do{f.push(s);seen.add(s);s=h0.get(s);if(s===undefined||seen.has(s))throw Error("not a genuine continued side");f.push(s);seen.add(s);s=h1.get(s);if(s===undefined)throw Error("open h1")}while(s!==a);F.push(f)}return F}
function outSide(s){let x=s/3|0,j=s%3,z=sl(v(x),j),e=sl(v(x),3-k(x)-j),w=lower[e],z1=trans(e,j,w),j1=trans(e,k(x),w);return {cap:C.get(z),id:Math.min(e,w),op:[3*z+k(x),3*z1+k(j1)].sort((a,b)=>a-b)}}
function perms(a){let out=[];function r(p,used){if(p.length===a.length){out.push(p);return}for(let x of a)if(!used.includes(x))r([...p,x],[...used,x])}r([],[]);return out}
function canon(a){let Q=[];for(let s=0;s<a.length;s++){let p=[],q=[];for(let i=0;i<a.length;i++){let x=(s+i)%a.length,y=(s-i+a.length)%a.length;p.push(a[x]);q.push([a[y][0],a[(y+a.length-1)%a.length][1]])}Q.push(p,q)}return sortcyc(Q)[0]}
function capCycles(F,M){let occurrences={};for(let s of F.flat()){let x=Math.floor(s/3),j=s%3,z=sl(v(x),3-k(x)-j);(occurrences[z]??=[]).push([x,j])}
 for(let A of Object.values(occurrences)){if(A.length!==2||A[0][0]!==sl(v(A[1][0]),A[1][1])||A[1][0]!==sl(v(A[0][0]),A[0][1]))throw Error("real M2 two side occurrences")}
 let S=new Set(Object.keys(occurrences).map(Number)),out=[],seen=new Set;
 for(let z of S)if(!seen.has(z)){let p=occurrences[z][0][0],z0=z,p0=p,q=[],w=z;
 do{if(seen.has(w))throw Error("wrong repeated cap visit");seen.add(w);let d=M[p],t=trans(p,k(w),d);if(!S.has(t))throw Error("unclosed M2 cap");q.push([w,Math.min(p,d)]);let r=occurrences[t].map(a=>a[0]).filter(x=>x!==d);if(r.length!==1)throw Error("missing other actual inside ray");w=t;p=r[0]}while(w!==z0||p!==p0);
 out.push(canon(q))}
 return sortcyc(out)}
function classify(f,M){if(f.length!==4)return "-";let V=new Set(f.map(a=>v(a[0]))),E=new Set(f.map(a=>a[1]));if(V.size===4&&E.size===4)return "C";
if(V.size!==2||E.size!==3)return "-";let bridges=0,loops=0;for(let e of E){let ends=[v(e),v(M[e])],count=f.filter(a=>a[1]===e).length;if(!ends.every(x=>V.has(x)))return "-";if(ends[0]===ends[1]&&count===1)loops++;else if(ends[0]!==ends[1]&&count===2)bridges++;else return "-";}return bridges===1&&loops===2&&[...V].every(x=>f.filter(a=>v(a[0])===x).length===2)&&new Set([...E].filter(e=>v(e)===v(M[e])).map(v)).size===2?"D":"-"}
function test(U,S,M){let all=[...U,...S],val=all.map(f=>classify(f,M));if(U.length!==1||S.length!==3||val.includes("-"))return{val,stage:0,reason:"capLengthsOrType"};
 let C=all.map((f,i)=>({type:val[i],vertices:new Set(f.map(a=>v(a[0]))),edges:new Set(f.map(a=>a[1]))})).filter(a=>a.type==="C");
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if([...C[i].vertices].every(x=>C[j].vertices.has(x)))return{val,stage:1,reason:"distinctCapSameCubeVertexSet"};
 const share=(a,b)=>[...a.edges].some(e=>b.edges.has(e));
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)for(let l=j+1;l<C.length;l++)if(share(C[i],C[j])&&share(C[j],C[l])&&share(C[i],C[l])&&![...C[i].vertices].some(x=>C[j].vertices.has(x)&&C[l].vertices.has(x)))return{val,stage:2,reason:"threePairwiseEdgeAdjacentCubeCapsNoCommonVertex"};
 return{val,stage:3,reason:"necessarySurvivor"}}
let out=[];
for(let [key,mode,oldO] of man.passes.filter(a=>a[1]==="866")){
 let M=new Int16Array(48).fill(-1);key.split(",").map(Number).forEach((x,i)=>M[oct[i]]=x);let F=sectorGraph(oct,M),Q=F.find(f=>f.length===8);if(sk(Q)!==oldO)throw Error("O key");
 let H=F.filter(f=>f.length===6).map(f=>({key:sk(f),f,opp:f.filter((_,i)=>!(i&1)).map(outSide).sort((a,b)=>a.cap-b.cap)})).sort((a,b)=>a.key.localeCompare(b.key));
 if(new Set(H.flatMap(h=>h.opp.map(a=>a.cap))).size!==6||H.some(h=>h.opp.some(a=>caps[a.cap].length!==4)))throw Error("six distinct square caps required");
 function pair(a,b){let A=caps[a.cap],B=caps[b.cap],r=[];for(let p of perms(B)){let n=M.slice();A.forEach((x,i)=>{n[x]=p[i];n[p[i]]=x});let Q=sectorGraph([...A,...B],n);if(Q.length!==4||Q.some(f=>f.length!==4))continue;let f=Q.find(z=>[...a.op,...b.op].every(x=>z.includes(x)));if(f)r.push({pairs:A.map((x,i)=>[x,p[i]]),f})}return r}
 let rows=[],compatCounts=[];
 for(let p of perms(H[1].opp)){let rr=H[0].opp.map((a,i)=>pair(a,p[i]));compatCounts.push(rr.map(r=>r.length));
 function rec(i,A){if(i<3){for(let a of rr[i])rec(i+1,[...A,a]);return}
 let n=M.slice();for(let a of A)for(let [x,y] of a.pairs){n[x]=y;n[y]=x}
 let U=capCycles([Q],n),S=capCycles([...H.map(h=>h.f),...A.map(a=>a.f)],n);rows.push({pairs:H[0].opp.map((a,j)=>[a.cap,p[j].cap]),mate:[...n],squares:A.map(a=>sk(a.f)).sort(),U,S,...test(U,S,n)})}
 rec(0,[])
 }out.push({key,H:H.map(({key,opp})=>({key,opp})),compatCounts,rows})
}
return out;