// Independent cap-labelled M2 -> actual oppositely oriented M1. All positive native defect common.
// Input four exact stage-one B keys arrays.
const lists=[[2,2,3,7],[2,2,5,5],[2,3,4,5],[3,3,4,4]],sigma=[1,2,3,4,5,0,7,8,9,6,11,12,13,10],out={};
function cycles(p){let rem=new Set(p.map((_,i)=>i)),arr=[];while(rem.size){let x=rem.values().next().value,a=[];do{a.push(x);rem.delete(x);x=p[x]}while(x!==a[0]);arr.push(a)}return arr}
for(let list of lists){let k=list.join("-"),groups={},raw=[];for(let key of input[k]){
const t0=[...key].map(x=>x.charCodeAt(0)-97),ns=cycles(t0.map(x=>sigma[x])).sort((a,b)=>a.length-b.length||a[0]-b[0]);
let node=[],idx=[];ns.forEach((c,i)=>c.forEach((x,j)=>{node[x]=i;idx[x]=j}));
let forced=[[0,3],[1,4],[2,5]],need=ns.reduce((m,c,i)=>m|(c.length>2?1<<i:0),0);
for(let mask=need;mask<16;mask++){if((mask&need)!==need)continue;let included=ns.map((_,i)=>i).filter(i=>mask>>i&1);if(forced.some(([a,b])=>(mask>>node[a]&1)!==(mask>>node[b]&1)))continue;
let chosen=included.map(i=>ns[i]),d=chosen.map(c=>c.length).concat(Array(8-chosen.length).fill(2)),starts=[],total=0;
for(let n of d){starts.push(total);total+=n}
let fixed=forced.filter(([a,b])=>mask>>node[a]&1),min,images;
function rotate(offset){if(offset.length<chosen.length){for(let i=0;i<d[offset.length];i++)rotate(offset.concat(i));return}
let image=Array(14).fill(-1);chosen.forEach((c,i)=>c.forEach((x,j)=>image[x]=starts[i]+(offset[i]-j+d[i])%d[i]));
let p=fixed.map(e=>e.map(x=>image[x]).sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),s=p.flat().map(x=>String.fromCharCode(97+x)).join("");
if(min===undefined||s<min){min=s;images=image}
}rotate([]);
let gname=d.join(",")+"|"+min,group=groups[gname]||(groups[gname]={d,chosen:chosen.length,pairs:[],rows:[],fits:[],completion:{}});group.pairs=[];for(let i=0;i<min.length;i+=2)group.pairs.push([min.charCodeAt(i)-97,min.charCodeAt(i+1)-97]);
group.rows.push([key,mask,images]);}}
for(let [gname,G] of Object.entries(groups)){let d=G.d,v=[],rot=[],s=0;d.forEach((n,i)=>{for(let j=0;j<n;j++){v.push(i);rot.push(s+(j+1)%n)}s+=n});
let r=G.rows.length;for(let color=0;color<256;color++){if(color&1)continue;let sum=0;for(let i=0;i<8;i++)if(color>>i&1)sum+=d[i];if(sum!==11)continue;
if(G.pairs.some(([a,b])=>(color>>v[a]&1)===(color>>v[b]&1)))continue;
let bad=false;for(let j=G.chosen+1;j<8;j++)if((color>>(j-1)&1)>(color>>j&1))bad=true;if(bad)continue;
let tau=Array(22).fill(-1);for(let [a,b] of G.pairs){tau[a]=b;tau[b]=a}let left=[],right=[];for(let i=0;i<22;i++)if(tau[i]<0)((color>>v[i]&1)?right:left).push(i);
let all=0,connected=0,h={},surv=0;
function fill(i,available){if(i<left.length){for(let j=0;j<available.length;j++){let a=left[i],b=available[j];tau[a]=b;tau[b]=a;fill(i+1,available.slice(0,j).concat(available.slice(j+1)));tau[a]=tau[b]=-1}return}
all++;let reach=new Set([0]),stack=[0];while(stack.length){let a=stack.pop();for(let j=0;j<22;j++)if(v[j]===a&&!reach.has(v[tau[j]])){let b=v[tau[j]];reach.add(b);stack.push(b)}}if(reach.size!==8)return;connected++;
let fs=cycles(tau.map(x=>rot[x]));if(fs.length!==5)return;let sizes=fs.map(c=>c.length).sort((a,b)=>a-b).join(",");h[sizes]=(h[sizes]||0)+1;
if(sizes!=="4,4,4,4,6")return;surv++;let F=fs.find(c=>c.length===6);G.fits.push([color,tau.map(x=>String.fromCharCode(97+x)).join(""),F]);
}fill(0,right);G.completion[color]={all,connected,h,sphere:surv};
// Direct actual M1 orientation: the h0 side immediately preceding its h1 slot
// equals the original M2 h0 slot with the same name after inverse gauge.
}
let pass=0,tested=0;for(let [key,mask,image] of G.rows){let t0=[...key].map(x=>x.charCodeAt(0)-97),back=Array(22).fill(-1);image.forEach((x,j)=>{if(x>=0)back[x]=j});let count=0;
for(let [color,t,F] of G.fits){tested++;let ok=true;for(let i=0;i<3;i++){let a=back[F[i]],b=back[F[i+3]];if((a<0)!==(b<0)||a>=0&&t0[a]!==b){ok=false;break}}if(ok)count++}
pass+=count;raw.push([key,mask,image.map(x=>x<0?"-":String.fromCharCode(97+x)).join(""),gname,G.fits.length,count])}
G.count=r;G.tested=tested;G.pass=pass;delete G.rows}
out[k]={groups,raw};
}
return out;