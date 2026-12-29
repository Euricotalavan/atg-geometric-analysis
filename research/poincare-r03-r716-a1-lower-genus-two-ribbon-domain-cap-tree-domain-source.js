function domain(sig){
 let hist={},rows=[],allKinds=[];
 function comps(n,start=0){if(n===0)return [[]];let out=[];for(let i=start;i<sig.length;i++){let s=sig[i];if(s.n>n)break;for(let t of comps(n-s.n,i))out.push([s,...t])}return out}
 // Partition graph component occurrences by recursively assigning actual normalized surface (distinguished T index0, tori 1..)
 function groups(C){let out=new Map;function r(i,G){if(i===C.length){if(G[0].length===0)return;let K=[G[0],...G.slice(1).sort((a,b)=>a.join(",").localeCompare(b.join(",")))];let key=K.map(a=>a.map(j=>C[j].key).join("+")).join("/");out.set(key,K.map(a=>a.map(j=>C[j])));return}for(let j=0;j<=G.length;j++){if(j===G.length)r(i+1,[...G,[i]]);else{let s=G[j].reduce((n,k)=>n+C[k].g,0)+C[i].g;if(s<=(j===0?2:1)){let g=G.map(a=>a.slice());g[j].push(i);r(i+1,g)}}}}r(0,[[]]);return [...out.values()]}
 // for every connected graph choose actual complete rim counts. each rim≥4.
 function sides(s){let out=new Map;for(let z=0;z<1<<s.L.length;z++){let D=[],I=[];for(let i=0;i<s.L.length;i++)((z>>i)&1?D:I).push(s.L[i]);if(D.some(x=>x<4))continue;out.set(D.join(";"),{D,I})}return [...out.values()]}
 function variants(G,g){let out=new Map;function r(i,V){if(i===G.length){let K=V.map((a,i)=>({s:G[i],...a}));let n=0,gN=0,D=[],I=[];for(let x of K){n+=x.s.n;gN+=x.s.g;D.push(...x.D);I.push(...x.I)}if(K.some(x=>!x.I.length)&&(K.length!==1||K[0].s.g!==g))return;if(g===2&&I.length===0)return; // noncellular supplied
 let neg=D.length-(n/2+2-2*g);if(neg<0||(!I.length&&neg))return;
 let key=K.map(x=>x.s.key+"!"+x.D.join(",")).sort().join("+");out.set(key,{K,n,g,gN,D:D.sort((a,b)=>a-b),I:I.sort((a,b)=>a-b),neg,key});return}for(let z of sides(G[i]))r(i+1,[...V,z])}r(0,[]);return [...out.values()]}
 function mulParity(L){let s=new Set;for(let x of L){if(s.has(x))s.delete(x);else s.add(x)}return s.size===0}
 function bump(k){hist[k]=(hist[k]||0)+1}
 // enumerate physical mark/positive defect distribution. Given buckets incomplete rims, each graph at most number of multirim regions a.
 function physical(I,D,c,a){let N=I.length;let configs=new Map;
 // partition incomplete rim items by graph nodes, nonempty sorted canonical buckets
 function rec(i,B){if(i===N){if(B.length!==c)return;let bc=B.map(x=>x.slice().sort((a,b)=>a-b)).sort((a,b)=>a.join(",").localeCompare(b.join(",")));let k=bc.map(x=>x.join(",")).join("/");
 if(configs.has(k))return;
 // Assign m/complete defect to buckets using finite positive defect items, exact sum.
 let extras=D.filter(x=>x>4).map(x=>x-4).sort((a,b)=>a-b),possible=[];let eB=Array(c).fill(0);
 let hit=false;
 function de(i){if(hit)return;if(i===extras.length){let ms=bc.map((x,j)=>(8-x.reduce((s,l)=>s+4-l,0)+eB[j])/3);if(ms.every(m=>m>=0&&m%2===0)&&ms.reduce((a,b)=>a+b,0)===8){hit=true;possible.push({ms,eB:eB.slice()})}return}
 for(let j=0;j<c;j++){eB[j]+=extras[i];de(i+1);eB[j]-=extras[i]}}
 de(0); if(hit)configs.set(k,{b:bc,...possible[0]}); return;}
 for(let j=0;j<B.length;j++)if(B[j].length<a){let p=B.map(x=>x.slice());p[j].push(I[i]);rec(i+1,p)}if(B.length<c)rec(i+1,[...B,[I[i]]])}
 rec(0,[]);return [...configs.values()]
 }
 let sphereRows={2:[[10,...Array(8).fill(4)],[8,6,...Array(7).fill(4)],[6,6,6,...Array(6).fill(4)]],4:[[6,6,...Array(6).fill(4)]],8:[[]]};
 for(let n of [2,4,8])for(let C of comps(n))for(let G of groups(C)){
 let Vs=G.map((g,i)=>variants(g,i===0?2:1));
 function rec(i,V){if(i<Vs.length){for(let x of Vs[i])rec(i+1,[...V,x]);return}
 for(let S of sphereRows[n]){
 bump("nominal"+n);let D=[...S,...V.flatMap(x=>x.D)],I=V.flatMap(x=>x.I),allL=[...D,...I];if(!mulParity(allL))continue;bump("parity"+n);let k=V.reduce((a,b)=>a+b.neg,0),a=(I.length-k)/2,c=1+a+k;if(a<1||!Number.isInteger(a)||c>I.length||c<2||I.length>c*a)continue;
 if(D.reduce((s,l)=>s+l-4,0)+I.reduce((s,l)=>s+l,0)+4*k!==16)continue;
 bump("tree"+n);let P=physical(I.sort((a,b)=>a-b),D,c,a);if(!P.length)continue;bump("marked"+n);
 let row={n,S,V:V.map(v=>({n:v.n,g:v.g,gN:v.gN,K:v.K.map(k=>({sig:k.s.key,D:k.D,I:k.I})),neg:v.neg})),I,D:D.sort((a,b)=>a-b),k,a,c,P};rows.push(row)
 }
 }rec(0,[])
 }
 return {hist,rows}
}