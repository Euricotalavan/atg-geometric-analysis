// Exact signed lift-chain sanity replay for the true near/far three-lane cap word.
// Labels 0,1,2 are the actual transported near A,B,C; far labels indexed via the actual handle transport.
const P={i:[1,0,2],j:[0,2,1],t:[0,1,2]};
function chain(word,start){let v=start,c={i:[0,0,0],j:[0,0,0],t:[0,0,0]};for(let [b,e] of word){let u=P[b][v];c[b][e>0?v:u]+=e;v=u;}if(v!==start)throw Error("not closed");return c;}
for(let ei of [1,-1])for(let ej of [1,-1])for(let k of [1,-1]){
 const ai=k*ei,aj=-k*ej,S=[['t',1],['j',aj],['t',-1],['i',ai],['t',1]],w=[['i',ei],...S,['j',ej],...S.slice().reverse().map(([b,e])=>[b,-e])];
 const D=k===-1?0:1,rows=[];for(let v=0;v<3;v++){let c=chain(w,v);let ex=v===D?{i:[ei,ei,-ei],j:[-ej,ej,ej],t:[0,0,0]}:{i:[0,0,ei],j:[ej,0,0],t:[0,0,0]};if(JSON.stringify(c)!==JSON.stringify(ex))throw Error("chain table");rows.push(c)}
 console.log(JSON.stringify({ei,ej,k,distinctDouble:D,rows}));
}
