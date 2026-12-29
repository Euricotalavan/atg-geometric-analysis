// R732 D12,O,O two r2 W, same-role O branch. Input intrinsic actual r2 archive.
const O=R.find(x=>x.deg.join()==="4,4").pass.filter(x=>x.dualLoops===2),D=R.find(x=>x.deg.join()==="6,2").pass;
const d=[0,1,2,3,4,5],o=[3,2,1,0,0,5,4,3],raw=[],cnt={all:0,pair:0,fit:0,connected:0};
function solve(E){let adj=Array.from({length:6},()=>[]);for(let [a,b,c] of E){adj[a].push([b,c]);adj[b].push([a,c])}
 let groups=[],seen=new Set;for(let i=0;i<6;i++)if(!seen.has(i)){let C=[i];seen.add(i);for(let j=0;j<C.length;j++)for(let [v] of adj[C[j]])if(!seen.has(v)){seen.add(v);C.push(v)}groups.push(C)}
 let witnesses=[];for(let C of groups){let M=Array(6).fill(-1);function rec(i,mask){if(i===C.length)return true;let x=C[i];for(let f=0;f<6;f++)if(!(mask>>f&1)){M[x]=f;let ok=true;for(let a of C)if(M[a]>=0){let es=adj[a].filter(([b])=>M[b]>=0);for(let [b] of es)if((M[a]>>1)===(M[b]>>1))ok=false;for(let j=0;j<es.length;j++)for(let k=j+1;k<es.length;k++){let [b,c]=es[j],[d,e]=es[k];if(((M[b]>>1)===(M[d]>>1))!==(c===e))ok=false}}if(ok&&rec(i+1,mask|1<<f))return true;M[x]=-1}return false}if(!rec(0,0))return {groups,ok:false};witnesses.push(C.map(x=>[x,M[x]]))}return{groups,ok:true,witnesses}
}
for(let w of O)for(let t of D){cnt.all++;let E=[];for(let z of w.edges)E.push([...z.slice(0,2).map(i=>o[i]).sort((a,b)=>a-b),0]);for(let z of t.edges)if(z[2]===0&&z[3]===0)E.push([...z.slice(0,2).map(i=>d[i]).sort((a,b)=>a-b),1]);let good=!E.some(x=>x[0]===x[1])&&new Set(E.map(x=>x.slice(0,2).join())).size===E.length,stage=0,groups=[];
 if(good){cnt.pair++;stage=1;let z=solve(E);groups=z.groups;if(z.ok){stage=2;cnt.fit++;if(groups.length===1)cnt.connected++}}
 raw.push({w:w.m,t:t.m,E,stage,groups})
}
return{cnt,raw};