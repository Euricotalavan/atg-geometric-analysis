// Independent cap-labelled M1 r3 torus domain, true opposite M2 target orientation.
const sigma=[1,2,3,4,5,0,7,8,9,6,11,12,13,10],groups={},original={},result={};
function cyc(p){let rem=new Set(p.map((_,i)=>i)),cs=[];while(rem.size){let x=rem.values().next().value,c=[];do{c.push(x);rem.delete(x);x=p[x]}while(x!==c[0]);cs.push(c)}return cs}
function connected(t,cs,v){let todo=[0],seen=new Set(todo);while(todo.length){let i=todo.pop();for(let a of cs[i]){let j=v[t[a]];if(!seen.has(j)){seen.add(j);todo.push(j)}}}return seen.size===cs.length}
function coloring(t,cs,v){let c=Array(cs.length).fill(-1),todo=[0];c[0]=0;while(todo.length){let i=todo.pop();for(let a of cs[i]){let j=v[t[a]];if(c[j]===c[i])return 0;if(c[j]<0){c[j]=1-c[i];todo.push(j)}}}return 1}
function slots(d){let cs=[],v=[],rho=[],base=0;for(let i=0;i<d.length;i++){let c=[];for(let j=0;j<d[i];j++){c.push(base+j);v.push(i);rho.push(base+(j+1)%d[i])}base+=d[i];cs.push(c)}return {cs,v,rho}}
function pairShape(t,v,sh){let es={},shape={};for(let a=0;a<t.length;a++)if(a<t[a]){let i=v[a],j=v[t[a]],key=[i,j].sort().join("");es[key]=(es[key]||0)+1;let k=sh.includes(i)&&sh.includes(j)?"DD":sh.includes(i)||sh.includes(j)?"DS":"SS";if(i===j)k+="loop";shape[k]=(shape[k]||0)+1}let fmt=z=>Object.entries(z).sort().map(([k,x])=>k+":"+x).join(",");return [fmt(es),fmt(shape)]}
let total=0;
function main(L,pairs){if(L.length){let a=L[0];for(let j=1;j<L.length;j++)main(L.slice(1,j).concat(L.slice(j+1)),pairs.concat([[a,L[j]]]));return}total++;let t=Array(14);for(let [a,b] of pairs){t[a]=b;t[b]=a}
let cs=cyc(t.map(x=>sigma[x])).sort((a,b)=>a.length-b.length||a[0]-b[0]);if(cs.length!==4||cs.some(c=>c.length<2))return;let d=cs.map(c=>c.length),v=[];cs.forEach((c,i)=>c.forEach(x=>v[x]=i));if(!connected(t,cs,v))return;
let l=d.join("-"),K=result[l]||(result[l]={cap:0,subsets:0,fit:0,final:0,full:0,nonfull:0,joined:0,nonfullJoined:0,raw:[],residual:{}}),rows=original[l]||(original[l]=[]);K.cap++;
let s=t.map(x=>String.fromCharCode(97+x)).join(""),E=[[0,3],[1,4],[2,5]],subs=[],required=0;d.forEach((a,i)=>{if(a>2)required|=1<<i});
for(let m=required;m<16;m++){if((m&required)!==required||E.some(([a,b])=>(m>>v[a]&1)!==(m>>v[b]&1)))continue;
let inc=[0,1,2,3].filter(i=>m>>i&1),nd=inc.map(i=>d[i]),dd=nd.concat(Array(4-inc.length).fill(2)),qq=slots(dd),fix=E.filter(([a,b])=>m>>v[a]&1),min,images,off;
function rot(s){if(s.length<inc.length){for(let j=0;j<nd[s.length];j++)rot(s.concat(j));return}let img=Array(14).fill(-1);inc.forEach((z,i)=>cs[z].forEach((x,j)=>img[x]=qq.cs[i][(s[i]-j+nd[i])%nd[i]]));let k=fix.map(pair=>pair.map(x=>img[x]).sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).flat().map(x=>String.fromCharCode(97+x)).join("");if(min===undefined||k<min){min=k;images=img;off=s}}
rot([]);let key=dd.join(",")+"|"+inc.length+"|"+min,G=groups[key]||(groups[key]={dd,shared:inc.length,pat:min,mult:0,all:0,conn:0,fits:[]});G.mult++;K.subsets++;subs.push([m,key,images,off]);}
rows.push([s,subs]);}
main([...Array(14).keys()],[]);
for(let G of Object.values(groups)){let {cs,v,rho}=slots(G.dd),t=Array(14).fill(-1);for(let j=0;j<G.pat.length;j+=2){let a=G.pat.charCodeAt(j)-97,b=G.pat.charCodeAt(j+1)-97;t[a]=b;t[b]=a}let L=t.map((x,i)=>x<0?i:-1).filter(x=>x>=0);
function rec(L){if(L.length){let a=L[0];for(let j=1;j<L.length;j++){let b=L[j];t[a]=b;t[b]=a;rec(L.slice(1,j).concat(L.slice(j+1)));t[a]=t[b]=-1}return}G.all++;if(!connected(t,cs,v))return;G.conn++;let fs=cyc(t.map(x=>rho[x]));if(fs.map(c=>c.length).sort((a,b)=>a-b).join()!=="4,4,6")return;let F=fs.find(c=>c.length===6),E=[0,1,2].map(i=>[F[i],F[i+3]]);G.fits.push([t.map(x=>String.fromCharCode(97+x)).join(""),coloring(t,cs,v),F,E]);}
rec(L);}
let PC=[[0,1,2,3,4,5],[6,7,8,9],[10,11,12,13]],pid=[];PC.forEach((c,i)=>c.forEach(x=>pid[x]=i));
for(let [l,rows] of Object.entries(original)){let K=result[l];for(let [s,subs] of rows){let t=[...s].map(c=>c.charCodeAt(0)-97),cs=cyc(t.map(x=>sigma[x])).sort((a,b)=>a.length-b.length||a[0]-b[0]),v=[];cs.forEach((c,i)=>c.forEach(x=>v[x]=i));let pb=coloring(t,cs,v),out=[];
for(let [m,key,img,off] of subs){let G=groups[key];if(G.fits.length)K.fit++;let back=Array(14).fill(-1);img.forEach((x,i)=>{if(x>=0)back[x]=i});let hits=[];
for(let i=0;i<G.fits.length;i++){let [ss,qb,F,E]=G.fits[i],ok=true;for(let [a,b] of E)if((back[a]<0)!==(back[b]<0)||back[a]>=0&&t[back[a]]!==back[b])ok=false;if(!ok)continue;hits.push(i);K.joined++;
if(m!==15){K.nonfullJoined++;let q=slots(G.dd),tq=[...ss].map(c=>c.charCodeAt(0)-97),QC=cyc(tq.map(x=>q.rho[x])),qid=[];QC.forEach((c,i)=>c.forEach(x=>qid[x]=i));let pi=[[],[]],qi=[[],[]];for(let j=0;j<6;j++)if(img[j]>=0)qi[j%2].push(qid[img[j]]);F.forEach((x,j)=>{if(back[x]>=0)pi[j%2].push(pid[back[x]])});
let psh=[0,1,2,3].filter(i=>m>>i&1),qsh=[...Array(G.shared).keys()],pn=[0,1,2,3].filter(i=>!(m>>i&1)),qn=[0,1,2,3].filter(i=>i>=G.shared),pnCaps=pn.map(i=>cs[i].map(x=>pid[x])),qnCaps=qn.map(i=>q.cs[i].map(x=>qid[x]));
let par=(C,I)=>I.map(z=>z.map(x=>C[x].length).sort((a,b)=>a-b).join(",")+":"+(new Set(z).size===z.length?"d":"r")).sort().join(";"),esp=[[0,3],[1,4],[2,5]].map(pair=>pair.map(x=>psh.includes(v[x])?"D":"S").sort().join("")).sort().join("/"),esq=E.map(pair=>pair.map(x=>q.v[x]<G.shared?"D":"S").sort().join("")).sort().join("/");
let [pe,ps]=pairShape(t,v,psh),[qe,qs]=pairShape(tq,q.v,qsh),sig=[pb,qb,esp,esq,ps,qs,par(PC,pnCaps),par(QC,qnCaps),par(PC,pi),par(QC,qi)].join("|");let D=K.residual[sig]||(K.residual[sig]={count:0,pEdges:{},qEdges:{},qKeys:[],example:[s,m,key,img,ss,PC[0],F,pi,qi,pnCaps,qnCaps]});D.count++;D.pEdges[pe]=(D.pEdges[pe]||0)+1;D.qEdges[qe]=(D.qEdges[qe]||0)+1;if(!D.qKeys.includes(ss))D.qKeys.push(ss);
}}
if(hits.length){K.final++;if(m===15)K.full++;else K.nonfull++}out.push([m,key,off,hits]);}
K.raw.push([s,out]);}}
return {total,groups,result};