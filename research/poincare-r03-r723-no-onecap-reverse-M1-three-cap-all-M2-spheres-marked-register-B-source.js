// Independently cap-labelled exhaustive original M1 ribbon domain; all M2 spheres, marked or unmarked.
const stage=(()=>{// Independent cap-labelled reverse torus and marked M2 sphere group discovery.
const sig=[1,2,3,4,5,0,7,8,9,6,11,12,13,10],out={};
function cyc(p){let rem=new Set(p.map((_,i)=>i)),cs=[];while(rem.size){let x=rem.values().next().value,c=[];do{c.push(x);rem.delete(x);x=p[x]}while(x!==c[0]);cs.push(c)}return cs}
function complete(left,pairs){if(left.length){let a=left[0];for(let j=1;j<left.length;j++)complete(left.slice(1,j).concat(left.slice(j+1)),pairs.concat([[a,left[j]]]));return}
let t=Array(14);for(let [a,b] of pairs){t[a]=b;t[b]=a}let native=cyc(t.map(x=>sig[x])).sort((a,b)=>a.length-b.length||a[0]-b[0]);if(native.length!==4||native.some(c=>c.length<2))return;
let v=[],d=native.map(c=>c.length);native.forEach((c,i)=>c.forEach(x=>v[x]=i));let reach=new Set([0]),stack=[0];while(stack.length){let i=stack.pop();for(let x of native[i]){let j=v[t[x]];if(!reach.has(j)){reach.add(j);stack.push(j)}}}if(reach.size!==4)return;
let k=d.join("-"),R=out[k]||(out[k]={cap:0,rows:0,keys:[]});R.cap++;
let E=[[0,3],[1,4],[2,5]],regs=[];
function partition(left,parts){if(left){let first=left&-left;for(let m=left;m>0;m=(m-1)&left)if(m&first&&!E.some(([a,b])=>(m>>v[a]&1)!==(m>>v[b]&1)))partition(left^m,parts.concat(m));return}
let gs=parts.map(m=>[0,1,2,3].filter(i=>m>>i&1)),D=gs.map(g=>g.reduce((s,i)=>s+2*d[i]-4,0));if(D.some(x=>x%4))return;
for(let f=0;f<gs.length;f++)if(D[f]>0){let p=[],opts=[];gs.forEach((g,j)=>g.forEach(i=>p[i]=j));for(let j=0;j<gs.length;j++){let r=2+D[j]/4,eps=+(j===f),a=[];for(let m=0;m<=r-eps&&m<=8;m+=2){let e=2*r+eps-3*m/2,n=e+2-r;if(n<gs[j].length||2*e!==gs[j].reduce((s,i)=>s+d[i],0)+2*(n-gs[j].length))continue;if(m===0){let ok=false;for(let mask=0;mask<16;mask++){if(E.some(([a,b])=>p[v[a]]===j&&(mask>>v[a]&1)===(mask>>v[b]&1)))continue;let s0=0,s1=0;for(let i of gs[j])if(mask>>i&1)s1+=d[i];else s0+=d[i];if(s0<=e&&s1<=e&&(e-s0)%2===0&&(e-s1)%2===0){ok=true;break}}if(!ok)continue}a.push(m)}opts.push(a)}
function marks(m,total){if(total>8)return;if(m.length===opts.length){regs.push([p,f,m]);return}for(let x of opts[m.length])marks(m.concat(x),total+x)}marks([],0)}
}partition(15,[]);if(regs.length){R.rows++;R.keys.push([t.map(x=>String.fromCharCode(97+x)).join(""),regs])}
}complete([...Array(14).keys()],[]);return out;})();
const grp=(()=>{const input=stage;const sig=[1,2,3,4,5,0,7,8,9,6,11,12,13,10],groups={},rows={};
function cyc(p){let rem=new Set(p.map((_,i)=>i)),cs=[];while(rem.size){let x=rem.values().next().value,c=[];do{c.push(x);rem.delete(x);x=p[x]}while(x!==c[0]);cs.push(c)}return cs}
for(let [l,R] of Object.entries(input)){let rr=rows[l]=[];for(let [str,regs] of R.keys){let t=[...str].map(x=>x.charCodeAt(0)-97),ns=cyc(t.map(x=>sig[x])).sort((a,b)=>a.length-b.length||a[0]-b[0]),d=ns.map(c=>c.length),v=[];ns.forEach((c,i)=>c.forEach(x=>v[x]=i));let E=[[0,3],[1,4],[2,5]];
for(let [p,f,m] of regs){let gs=[];for(let j=0;j<m.length;j++){let inc=[0,1,2,3].filter(i=>p[i]===j),nd=inc.map(i=>d[i]),D=nd.reduce((s,x)=>s+2*x-4,0),r=2+D/4,eps=+(j===f),e=2*r+eps-3*m[j]/2,n=e+2-r,dd=nd.concat(Array(n-inc.length).fill(2)),base=[],k=0;for(let x of dd){base.push(k);k+=x}
let chosen=inc.map(i=>ns[i]),pairs=E.filter(([a,b])=>p[v[a]]===j),min,images;
function offsets(s){if(s.length<inc.length){for(let x=0;x<nd[s.length];x++)offsets(s.concat(x));return}
let img=Array(14).fill(-1);chosen.forEach((c,i)=>c.forEach((x,q)=>img[x]=base[i]+(s[i]-q+nd[i])%nd[i]));let k=pairs.map(pair=>pair.map(x=>img[x]).sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).flat().map(x=>String.fromCharCode(97+x)).join("");if(min===undefined||k<min){min=k;images=img}
}offsets([]);let cap=Array(m[j]).fill(1).concat(Array(r-m[j]-eps).fill(4),eps?[6]:[]),key=dd.join(",")+"|"+cap.join(",")+"|"+inc.length+"|"+min,G=groups[key]||(groups[key]={dd,cap,shared:inc.length,pat:min,mul:0});G.mul++;gs.push([key,images]);}
rr.push([str,p,f,m,gs]);}
}}return {groups,rows};})();
const comp=(()=>{const input=grp.groups;const out={};function cyc(p){let rem=new Set(p.map((_,i)=>i)),cs=[];while(rem.size){let x=rem.values().next().value,c=[];do{c.push(x);rem.delete(x);x=p[x]}while(x!==c[0]);cs.push(c)}return cs}
for(let [key,G] of Object.entries(input)){let d=G.dd,n=d.length,v=[],rot=[],base=[],p=0;d.forEach((x,i)=>{base.push(p);for(let j=0;j<x;j++){v.push(i);rot.push(p+(j+1)%x)}p+=x});let tau=Array(p).fill(-1),pairs=[];for(let j=0;j<G.pat.length;j+=2){let a=G.pat.charCodeAt(j)-97,b=G.pat.charCodeAt(j+1)-97;tau[a]=b;tau[b]=a;pairs.push([a,b])}
let R=out[key]={all:0,conn:0,fit:0,hex:{}};let want=G.cap.join(","),mark=G.cap.includes(1),hex=G.cap.includes(6);
function test(){R.all++;let reach=new Set([0]),stack=[0];while(stack.length){let a=stack.pop();for(let j=base[a];j<base[a]+d[a];j++){let b=v[tau[j]];if(!reach.has(b)){reach.add(b);stack.push(b)}}}if(reach.size!==n)return;R.conn++;let C=cyc(tau.map(x=>rot[x]));if(C.map(c=>c.length).sort((a,b)=>a-b).join()!==want)return;R.fit++;if(hex){let F=C.find(c=>c.length===6),k=[0,1,2].map(i=>[F[i],F[i+3]].sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).flat().map(x=>String.fromCharCode(97+x)).join("");R.hex[k]=(R.hex[k]||0)+1}}
if(mark){let rest=tau.map((x,i)=>x<0?i:-1).filter(x=>x>=0);function rec(L){if(!L.length){test();return}let a=L[0];for(let j=1;j<L.length;j++){let b=L[j];tau[a]=b;tau[b]=a;rec(L.slice(1,j).concat(L.slice(j+1)));tau[a]=tau[b]=-1}}rec(rest)}
else for(let mask=0;mask<(1<<n);mask++){if(mask&1)continue;let s=0;for(let i=0;i<n;i++)if(mask>>i&1)s+=d[i];if(s!==p/2||pairs.some(([a,b])=>(mask>>v[a]&1)===(mask>>v[b]&1)))continue;let sorted=true;for(let j=G.shared+1;j<n;j++)if((mask>>(j-1)&1)>(mask>>j&1))sorted=false;if(!sorted)continue;let a=[],b=[];for(let i=0;i<p;i++)if(tau[i]<0)((mask>>v[i]&1)?b:a).push(i);function rec(i,L){if(i===a.length){test();return}let x=a[i];for(let j=0;j<L.length;j++){let y=L[j];tau[x]=y;tau[y]=x;rec(i+1,L.slice(0,j).concat(L.slice(j+1)));tau[x]=tau[y]=-1}}rec(0,b)}
}return out;})();
const fin=(()=>{const out={};for(let [l,rows] of Object.entries(grp.rows)){let R=out[l]={rows:rows.length,groupOK:0,pass:0,raw:[]};for(let [str,p,f,m,gs] of rows){let ok=gs.every(([k])=>comp[k].fit>0),fits=0;if(ok){R.groupOK++;let [k,img]=gs[f],back=Array(comp[k]&&grp.groups[k].dd.reduce((s,x)=>s+x,0)).fill(-1),t=[...str].map(c=>c.charCodeAt(0)-97);img.forEach((x,j)=>{if(x>=0)back[x]=j});for(let [pat,c] of Object.entries(comp[k].hex)){let yes=true;for(let i=0;i<pat.length;i+=2){let a=back[pat.charCodeAt(i)-97],b=back[pat.charCodeAt(i+1)-97];if((a<0)!==(b<0)||a>=0&&t[a]!==b){yes=false;break}}if(yes)fits+=c}if(fits)R.pass++}R.raw.push([str,p,f,m,+ok,fits])}}return out;})();
const raw=(()=>{// Exact compact raw reconstruction: each original 14-slot key plus width2 candidate
// count; each ordered allocation encodes restricted-growth partition rank, F_U group,
// all even m/2 as base3 integer padded to four digits, and connected-sphere+final-pass bits.
// The exact chosen input/partition reconstructs every discarded canonical group/phase gauge
// via the unmodified source. Current all final-pass bits are zero.
let parts=[];function pt(p,m){if(p.length===4){parts.push(p.join(""));return}for(let j=0;j<=m+1;j++)pt(p.concat(j),Math.max(m,j))}pt([0],0);
const pad=(n,w)=>n.toString(36).padStart(w,"0");
let out={};for(let [l,R] of Object.entries(fin)){let blocks=new Map();for(let [key,p,f,m,ok,fit] of R.raw){let mcode=0;for(let x of m)mcode=mcode*3+x/2;for(let i=m.length;i<4;i++)mcode*=3;let code=((parts.indexOf(p.join(""))*4+f)*81+mcode)*4+2*ok+(fit>0?1:0);let s=pad(code,3);if(s.length!==3)throw Error("row width");let arr=blocks.get(key)||[];arr.push(s);blocks.set(key,arr)}
let packed="";for(let [key,a] of blocks)packed+=key+pad(a.length,2)+a.join("");out[l]={packed,keys:blocks.size,rows:R.rows,groupOK:R.groupOK,pass:R.pass};}
return out;})();
return {groups:grp.groups,comp,raw};