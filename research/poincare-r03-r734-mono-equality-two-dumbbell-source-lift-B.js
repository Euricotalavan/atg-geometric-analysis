function analyze(G,by){
 let {rot,mate,owner,edges}=G,p=Array.from({length:12},(_,i)=>i);function find(a){while(p[a]!==a)a=p[a];return a}function union(a,b){a=find(a);b=find(b);if(a!==b)p[b]=a}for(let t=0;t<48;t++)union(owner[t],owner[mate[t]]);
 let comps=new Map;for(let v=0;v<12;v++){let r=find(v);if(!comps.has(r))comps.set(r,{v:0,e:0,f:0,h:0});comps.get(r).v++}
 for(let t=0;t<48;t++)if(t<mate[t])comps.get(find(owner[t])).e++;
 let face=Array(48).fill(-1),mark=[],fi=0;for(let t=0;t<48;t++)if(face[t]<0){let q=[],u=t;do{face[u]=fi;q.push(u);u=rot[mate[u]]}while(u!==t);let m=q.length===1&&owner[t]%3===0&&t%2===0?1:0;mark.push(m);let c=comps.get(find(owner[t]));c.f++;c.h+=m;fi++}
 let gm=[...comps.values()].map(c=>[(2-c.v+c.e-c.f)/2,c.h]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 let R={gm,planar:gm.every(x=>x[0]===0),oddComp:false,coverOK:false,closedOK:false,nsol:0};
 if(!R.planar)return R;R.oddComp=gm.some(x=>x[1]%2);if(R.oddComp)return R;if(mark.reduce((a,b)=>a+b,0)!==4)throw Error("not four marks");
 // Independent face-dual parity construction, no Gaussian elimination.
 let adj=Array.from({length:fi},()=>[]),edgeVal=Array(24).fill(0);for(let t=0;t<48;t++)if(t<mate[t]){let a=face[t],b=face[mate[t]],e=edges[t];if(a!==b){adj[a].push([b,e]);adj[b].push([a,e])}}
 let used=new Set,v=mark.slice();for(let f=0;f<fi;f++)if(!used.has(f)){let q=[f],par=new Map;used.add(f);for(let a of q)for(let [b,e]of adj[a])if(!used.has(b)){used.add(b);par.set(b,[a,e]);q.push(b)}for(let b of q.slice(1).reverse()){let [a,e]=par.get(b);edgeVal[e]=v[b];v[a]^=v[b]}if(v[f])return R}R.coverOK=true;
 // Each occurrence endpoint is a distinct visit; transport constraints along actual edges then opposite at every crossing.
 let a=Array.from({length:24},()=>[]);function add(a,u,v,k){a[u].push([v,k]);a[v].push([u,k])}
 for(let t=0;t<48;t++)if(t<mate[t])add(a,t/2|0,mate[t]/2|0,edgeVal[edges[t]]);
 function consistent(a){let color=Array(a.length).fill(-1),components=0;for(let u=0;u<a.length;u++)if(color[u]<0){components++;color[u]=0;let q=[u];for(let x of q)for(let [y,k]of a[x]){let k2=color[x]^k;if(color[y]<0){color[y]=k2;q.push(y)}else if(color[y]!==k2)return -1}}return components}
 if(consistent(a)<0)return R;R.closedOK=true;let visits=Array.from({length:12},()=>[]);for(let j=0;j<24;j++)visits[owner[2*j]].push(j);for(let [u,v]of visits)add(a,u,v,1);let d=consistent(a);if(d>=0)R.nsol=2**d;return R;
}
// Actual equality mono source-sphere necessary register. No external input.
const oc=(v,i)=>3*v+i, tok=(o,r,h)=>4*o+2*r+h;
function norm(P){return P.map(p=>p.slice().sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1])}
function enumerateMatch(a){if(!a.length)return[[]];let out=[];let x=a.at(-1);for(let j=0;j<a.length-1;j++)for(let q of enumerateMatch(a.filter((_,i)=>i!==j&&i!==a.length-1)))out.push([[a[j],x],...q]);return out}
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
