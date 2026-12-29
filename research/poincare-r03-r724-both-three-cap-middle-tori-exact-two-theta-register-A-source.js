// Independent native-labelled M1 r3 torus domain, actual opposite M2 r3 target.
// Mirror target orientation: its cap preceding h1 sides = original native predecessor.
const lists=[];for(let a=2;a<=14;a++)for(let b=a;b<=14;b++)for(let c=b;c<=14;c++){let d=14-a-b-c;if(d>=c)lists.push([a,b,c,d])}
const groups={},original={},result={};
function slots(d){let v=[],rho=[],inv=[],base=[],p=0;d.forEach((a,i)=>{base.push(p);for(let j=0;j<a;j++){v.push(i);rho.push(p+(j+1)%a);inv.push(p+(j+a-1)%a)}p+=a});return {v,rho,inv,base}}
function cycles(t,rho){let C=[],cid=[],seen=0;for(let i=0;i<t.length;i++)if(!(seen>>i&1)){let c=[],x=i;do{seen|=1<<x;cid[x]=C.length;c.push(x);x=rho[t[x]]}while(x!==i);C.push(c)}return {C,cid,F:C.find(c=>c.length===6)}}
function conn(t,v){let got=1,last=0;while(got!==last){last=got;for(let i=0;i<t.length;i++)if(got>>v[i]&1)got|=1<<v[t[i]]}return got===15}
function bip(t,v){for(let m=0;m<16;m++)if(!t.some((x,i)=>(m>>v[x]&1)===(m>>v[i]&1)))return true;return false}
function edgeSig(t,v){let E={};for(let i=0;i<t.length;i++)if(i<t[i]){let k=[v[i],v[t[i]]].sort().join("");E[k]=(E[k]||0)+1}return Object.entries(E).sort().map(([k,x])=>k+":"+x).join(",")}
function nativeEdgeShape(t,v,shared){let E={};for(let i=0;i<t.length;i++)if(i<t[i]){let a=v[i],b=v[t[i]],s=shared.includes(a),q=shared.includes(b),key=s&&q?"DD":s||q?"DS":"SS";if(a===b)key+="loop";E[key]=(E[key]||0)+1}return Object.entries(E).sort().map(([k,x])=>k+":"+x).join(",")}
for(let d of lists){let l=d.join("-"),sp=slots(d),{v,rho,base}=sp,t=Array(14).fill(-1),rows=original[l]=[],K=result[l]={all:0,cap:0,subsets:0,fit:0,final:0,full:0,nonfull:0,joined:0,nonfullJoined:0,raw:[],residual:{}};
function rec(){let a=t.indexOf(-1);if(a>=0){for(let b=a+1;b<14;b++)if(t[b]<0){t[a]=b;t[b]=a;rec();t[a]=t[b]=-1}return}K.all++;if(!conn(t,v))return;let P=cycles(t,rho);if(P.C.map(c=>c.length).sort((a,b)=>a-b).join()!=="4,4,6")return;K.cap++;
let s=t.map(x=>String.fromCharCode(97+x)).join(""),E=[0,1,2].map(i=>[P.F[i],P.F[i+3]]),subs=[];
for(let m=1;m<16;m++){if(d.some((x,i)=>x>2&&!(m>>i&1)))continue;if(E.some(([a,b])=>(m>>v[a]&1)!==(m>>v[b]&1)))continue;let inc=[0,1,2,3].filter(i=>m>>i&1),nd=inc.map(i=>d[i]),dd=nd.concat(Array(4-inc.length).fill(2)),bb=slots(dd).base,fix=E.filter(([a,b])=>m>>v[a]&1),best=null,image=null,shift=null;
function sh(q){if(q.length<inc.length){for(let j=0;j<nd[q.length];j++)sh(q.concat(j));return}let img=Array(14).fill(-1);inc.forEach((z,i)=>{for(let j=0;j<nd[i];j++)img[base[z]+j]=bb[i]+(j+q[i])%nd[i]});let k=fix.map(pair=>pair.map(x=>img[x]).sort((a,b)=>a-b).join(",")).sort().join(";");if(best===null||k<best){best=k;image=img;shift=q}}
sh([]);let key=dd.join(",")+"|"+inc.length+"|"+best,G=groups[key]||(groups[key]={dd,shared:inc.length,pat:best,mult:0,all:0,conn:0,fits:[]});G.mult++;K.subsets++;subs.push([m,key,image,shift]);}
rows.push([s,subs]);}rec();}
for(let G of Object.values(groups)){let {v,rho,inv}=slots(G.dd),t=Array(14).fill(-1),E=G.pat?G.pat.split(";").map(s=>s.split(",").map(Number)):[];for(let [a,b] of E){t[a]=b;t[b]=a}
function rec(){let a=t.indexOf(-1);if(a>=0){for(let b=a+1;b<14;b++)if(t[b]<0){t[a]=b;t[b]=a;rec();t[a]=t[b]=-1}return}G.all++;if(!conn(t,v))return;G.conn++;let Q=cycles(t,rho);if(Q.C.map(c=>c.length).sort((a,b)=>a-b).join()!=="4,4,6")return;let pairs=[0,1,2].map(i=>[inv[Q.F[i]],inv[Q.F[i+3]]]);G.fits.push([t.map(x=>String.fromCharCode(97+x)).join(""),+bip(t,v),Q.F,pairs]);}rec();}
for(let [l,rows] of Object.entries(original)){let K=result[l],d=l.split("-").map(Number),{v,rho}=slots(d);
for(let [s,subs] of rows){let t=[...s].map(c=>c.charCodeAt(0)-97),P=cycles(t,rho),pb=+bip(t,v),out=[];
for(let [m,key,img,shift] of subs){let G=groups[key];if(G.fits.length)K.fit++;let back=Array(14).fill(-1);img.forEach((x,i)=>{if(x>=0)back[x]=i});let hits=[];
for(let i=0;i<G.fits.length;i++){let [ss,qb,F,E]=G.fits[i];if(E.some(([a,b])=>(back[a]<0)!==(back[b]<0)||back[a]>=0&&t[back[a]]!==back[b]))continue;hits.push(i);K.joined++;
if(m!==15){K.nonfullJoined++;let tq=[...ss].map(c=>c.charCodeAt(0)-97),q=slots(G.dd),Q=cycles(tq,q.rho),pi=[[],[]],qi=[[],[]];P.F.forEach((x,j)=>{if(img[x]>=0)qi[j%2].push(Q.cid[img[x]])});F.forEach((x,j)=>{let y=back[q.inv[x]];if(y>=0)pi[j%2].push(P.cid[y])});
let psh=[0,1,2,3].filter(i=>m>>i&1),qsh=[...Array(G.shared).keys()],pn=[0,1,2,3].filter(i=>!(m>>i&1)),qn=[0,1,2,3].filter(i=>i>=G.shared);
let pnCaps=pn.map(i=>v.map((z,j)=>z===i?P.cid[j]:-1).filter(x=>x>=0)),qnCaps=qn.map(i=>q.v.map((z,j)=>z===i?Q.cid[j]:-1).filter(x=>x>=0));
let par=(Z,ids)=>ids.map(c=>c.map(x=>Z.C[x].length).sort((a,b)=>a-b).join(",")+":"+(new Set(c).size===c.length?"d":"r")).sort().join(";");
let esp=[0,1,2].map(j=>[v[P.F[j]],v[P.F[j+3]]].map(x=>psh.includes(x)?"D":"S").sort().join("")).sort().join("/"),
esq=E.map(pair=>pair.map(x=>q.v[x]<G.shared?"D":"S").sort().join("")).sort().join("/");
let sig=[pb,qb,esp,esq,nativeEdgeShape(t,v,psh),nativeEdgeShape(tq,q.v,qsh),par(P,pnCaps),par(Q,qnCaps),par(P,pi),par(Q,qi)].join("|");let D=K.residual[sig]||(K.residual[sig]={count:0,pEdges:{},qEdges:{},qKeys:[],example:[s,m,key,img,ss,P.F,F,pi,qi,pnCaps,qnCaps]});D.count++;let a=edgeSig(t,v),b=edgeSig(tq,q.v);D.pEdges[a]=(D.pEdges[a]||0)+1;D.qEdges[b]=(D.qEdges[b]||0)+1;if(!D.qKeys.includes(ss))D.qKeys.push(ss);
}}
if(hits.length){K.final++;if(m===15)K.full++;else K.nonfull++}out.push([m,key,shift,hits]);}
K.raw.push([s,out]);}}
return {groups,result};