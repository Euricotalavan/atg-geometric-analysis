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
for(let [key,mode,oldD] of man.passes.filter(a=>a[1]==="12")){
 let M=new Int16Array(48).fill(-1);key.split(",").map(Number).forEach((x,i)=>M[oct[i]]=x);let F=sectorGraph(oct,M),D=F.find(f=>f.length===12);if(sk(D)!==oldD)throw Error("D key");
 let side=D.filter((_,i)=>!(i&1)).map(outSide),cnt=new Map;for(let a of side)cnt.set(a.id,1+(cnt.get(a.id)||0));let [a,b]=side.filter(a=>cnt.get(a.id)===1).sort((a,b)=>a.cap-b.cap);if(a.cap===b.cap||caps[a.cap].length!==4||caps[b.cap].length!==4)throw Error("two different square cap sides");
 let fs=F.slice().sort((a,b)=>sk(a).localeCompare(sk(b))),owner=new Map(fs.flatMap((a,i)=>a.map(x=>[x,i]))),edges=[];for(let x of oct)if(x<M[x]){let j=[0,1,2].filter(j=>j!==k(x)).map(j=>owner.get(3*x+j)).sort((a,b)=>a-b);edges.push(j)}edges.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 let bi=false;for(let mask=0;mask<(1<<F.length);mask++)if(edges.every(([x,y])=>(mask>>x&1)!==(mask>>y&1))){bi=true;break}
 let A=caps[a.cap],B=caps[b.cap],rows=[];
 for(let p of perms(B)){let n=M.slice();A.forEach((x,i)=>{n[x]=p[i];n[p[i]]=x});let Q=sectorGraph([...A,...B],n);if(Q.length!==4||Q.some(f=>f.length!==4))continue;let S=Q.find(f=>[...a.op,...b.op].every(x=>f.includes(x)));if(!S)continue;
 let U=capCycles([D,S],n),val=U.map(f=>classify(f,n)),capIdx=new Map(U.flatMap((f,i)=>f.map(z=>[z[0],i])));
 let ids=new Set([...D,...S].map(s=>{let x=s/3|0,e=sl(v(x),3-k(x)-s%3);return Math.min(e,lower[e])}));
 let bands=[...ids].sort((a,b)=>a-b).map(id=>({id,ends:[id,lower[id]],upper:[capIdx.get(id),capIdx.get(lower[id])]}));
 rows.push({mate:[...n],square:sk(S),U,val,bands})
 }
 out.push({key,D:sk(D),opps:[a,b],native:fs.map(sk),edges,bi,rows})
}
return out;