// R732 independently decode cap-role edges, connected component labels and all cube injections.
let a=R[2].pass.filter(r=>r.nativeLoops===2&&r.dualLoops===2),b=R[0].pass,cn={all:0,pair:0,fit:0,connected:0},raw=[],O=[3,2,1,0,0,5,4,3];
function injections(C,A=[]){if(A.length===C.length)return [A];return [...Array(6).keys()].filter(i=>!A.includes(i)).flatMap(i=>injections(C,A.concat(i)))}
function components(E){let seen=new Set,groups=[];for(let i=0;i<6;i++)if(!seen.has(i)){let C=[i];seen.add(i);for(let j=0;j<C.length;j++){for(let [u,v] of E){let w=u===C[j]?v:v===C[j]?u:-1;if(w>=0&&!seen.has(w)){seen.add(w);C.push(w)}}}groups.push(C)}return groups}
for(let W of a)for(let T of b){cn.all++;let E=[];for(let i=0;i<8;i++)if(i<W.m[i]){let u=O[i],v=O[W.m[i]];E.push([Math.min(u,v),Math.max(u,v),0])}
 for(let i=0;i<6;i++)if(i<T.m[i]&&T.m[i]<6)E.push([i,T.m[i],1]);
 let stage=0,groups=[];
 if(E.every(z=>z[0]!==z[1])&&new Set(E.map(z=>z[0]*6+z[1])).size===E.length){stage=1;cn.pair++;groups=components(E);let ok=groups.every(C=>injections(C).some(p=>{let axis=x=>Math.floor(p[C.indexOf(x)]/2);let F=E.filter(z=>C.includes(z[0]));
  if(F.some(([x,y])=>axis(x)===axis(y)))return false;for(let v of C){let P=F.filter(z=>z[0]===v||z[1]===v).map(z=>[axis(z[0]===v?z[1]:z[0]),z[2]]);if(P.some(([a,c],i)=>P.slice(i+1).some(([b,d])=>(a===b)!==(c===d))))return false}return true;
 }));if(ok){stage=2;cn.fit++;if(groups.length===1)cn.connected++}}
 raw.push({w:W.m,t:T.m,E,stage,groups});
}
return{cnt:cn,raw};