function parity(x){let v=0;while(x){v^=1;x&=x-1}return v}
function gf(rows){let P=new Map;for(let [bits0,k0]of rows){let b=bits0,k=k0;while(b){let j=31-Math.clz32(b);if(!P.has(j)){P.set(j,[b,k]);break}let [B,K]=P.get(j);b^=B;k^=K}if(!b&&k)return null}let sol=0;for(let j of [...P.keys()].sort((a,b)=>a-b)){let [b,k]=P.get(j);if(parity(b&sol)!==k)sol|=1<<j}return sol}
function analyze(G,by){
 let {ep,rot,mate,owner,edges}=G,seen=new Set,gm=[],equations=[];
 for(let root=0;root<48;root++)if(!seen.has(root)){let q=[root],vv=new Set;seen.add(root);for(let x of q){vv.add(owner[x]);for(let y of [rot[x],mate[x]])if(!seen.has(y)){seen.add(y);q.push(y)}}let W=new Set,f=0,h=0;for(let x of q)if(!W.has(x)){f++;let y=x,walk=[],bits=0;do{W.add(y);walk.push(y);bits^=1<<edges[y];y=rot[mate[y]]}while(y!==x);let mark=walk.length===1&&owner[walk[0]]%3===0&&walk[0]%2===0?1:0;h+=mark;equations.push([bits,mark])}gm.push([(2-vv.size+q.length/2-f)/2,h])}
 gm.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let R={gm,planar:gm.every(x=>x[0]===0),oddComp:false,coverOK:false,closedOK:false,nsol:0};
 if(!R.planar)return R;R.oddComp=gm.some(x=>x[1]%2);if(R.oddComp)return R;if(gm.reduce((s,x)=>s+x[1],0)!==4)throw Error("not four marks");
 let sol=gf(equations);if(sol===null)return R;R.coverOK=true;
 let rel=Array.from({length:12},()=>[-1,-1]),vars=Array.from({length:12},()=>[-1,-1]),varN=0,closed=true;
 for(let l of ["x","y","z"])for(let r of [0,1]){if(!by[l].length)continue;let root=by[l][0],q=[root],id=varN++;rel[root][r]=0;vars[root][r]=id;for(let o of q)for(let h of [0,1]){let t=tok(o,r,h),j=mate[t]/4|0,phase=rel[o][r]^((sol>>edges[t])&1);if(rel[j][r]<0){rel[j][r]=phase;vars[j][r]=id;q.push(j)}else if(rel[j][r]!==phase)closed=false}}
 if(!closed)return R;R.closedOK=true;let req=[];
 for(let v=0;v<4;v++)for(let j=0;j<3;j++){let s=3*v+j,a=oc(v,j),b=oc(v,(j+1)%3),ar=ep[a].indexOf(s),br=ep[b].indexOf(s);req.push([(1<<vars[a][ar])^(1<<vars[b][br]),1^rel[a][ar]^rel[b][br]])}
 for(let z=0;z<1<<varN;z++)if(req.every(([bits,k])=>parity(bits&z)===k))R.nsol++;
 return R;
}
// Actual equality mono source-sphere necessary register. No external input.
const oc=(v,i)=>3*v+i, tok=(o,r,h)=>4*o+2*r+h;
function norm(P){return P.map(p=>p.slice().sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1])}
function enumerateMatch(a){if(!a.length)return[[]];let out=[];for(let i=1;i<a.length;i++)for(let q of enumerateMatch(a.filter((_,j)=>j!==0&&j!==i)))out.push([[a[0],a[i]],...q]);return out}
function hidden(occs,V){if(!occs.length)return [[]];return enumerateMatch(occs).filter(H=>{let adj=new Map;for(let [a,b]of V.concat(H)){if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a)}let q=[occs[0]],S=new Set(q);for(let a of q)for(let b of adj.get(a))if(!S.has(b)){S.add(b);q.push(b)}return q.length===occs.length}).map(norm)}
function cart(xs){return xs.length?xs[0].flatMap(a=>cart(xs.slice(1)).map(b=>[a,...b])):[[]]}
function geometric(type,match,sg,H,V){
 let ep=Array.from({length:12},(_,i)=>{let v=i/3|0,j=i%3,a=3*v+(j+2)%3,b=3*v+j;return sg[i]===1?[a,b]:[b,a]});
 let rot=Array(48).fill(-1),mate=Array(48).fill(-1),owner=Array(48).fill(-1);
 for(let o=0;o<12;o++)for(let r=0;r<2;r++)for(let h=0;h<2;h++)owner[tok(o,r,h)]=ep[o][r];
 for(let v=0;v<4;v++)for(let j=0;j<3;j++){let s=3*v+j,a=oc(v,j),b=oc(v,(j+1)%3),ar=ep[a].indexOf(s),br=ep[b].indexOf(s),cy=[tok(a,ar,0),tok(b,br,0),tok(a,ar,1),tok(b,br,1)];cy.forEach((x,i)=>rot[x]=cy[(i+1)%4])}
 for(let h of [0,1])for(let [a,b]of (h?H.flat():V))for(let r=0;r<2;r++){let x=tok(a,r,h),y=tok(b,r,h);mate[x]=y;mate[y]=x}
 let edges=Array(48).fill(-1),en=0;for(let t=0;t<48;t++)if(edges[t]<0){edges[t]=edges[mate[t]]=en++}
 return{ep,rot,mate,owner,edges};
}
function run(type,pattern,match){
 let labels=Array.from({length:4},(_,v)=>[type==="A"?(v<2?"y":"z"):(v<2?"y":"x"),type==="A"?(v<2?"y":"z"):(v<2?"y":"x"),"x"]).flat();
 let V=Array.from({length:4},(_,v)=>[oc(v,0),oc(v,1)]).concat(match.map(([a,b])=>[oc(a,2),oc(b,2)]));
 let by=Object.fromEntries(["x","y","z"].map(l=>[l,labels.map((x,i)=>x===l?i:-1).filter(i=>i>=0)])),Hset=cart(["x","y","z"].map(l=>hidden(by[l],V.filter(([a])=>labels[a]===l))));
 let stat={hiddenChoices:Hset.length,rows:0,planar:0,oddComp:0,coverOK:0,closedOK:0,liftOK:0},raw=[];
 for(let p of [-1,1])for(let q of [-1,1])for(let b of [-1,1])for(let c of [-1,1]){
 let sg=Array(12);for(let v=0;v<4;v++){let x=v<2?p:q;sg[oc(v,0)]=x;sg[oc(v,1)]=-x}match.forEach(([a,d],i)=>{let x=i===0?b:c;sg[oc(a,2)]=x;sg[oc(d,2)]=-x});
 for(let H of Hset){stat.rows++;let G=geometric(type,match,sg,H,V),R=analyze(G,by);if(R.planar){stat.planar++;if(R.oddComp)stat.oddComp++;if(R.coverOK)stat.coverOK++;if(R.closedOK)stat.closedOK++;if(R.nsol>0)stat.liftOK++}
 raw.push({sg,H,gm:R.gm,cover:R.coverOK?1:0,closed:R.closedOK?1:0,n:R.nsol??0})}}
 raw.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));return{type,pattern,stat,raw};
}
return [run("A","mixed",[[0,2],[1,3]]),run("B","same",[[0,1],[2,3]]),run("B","mixed",[[0,2],[1,3]])];
