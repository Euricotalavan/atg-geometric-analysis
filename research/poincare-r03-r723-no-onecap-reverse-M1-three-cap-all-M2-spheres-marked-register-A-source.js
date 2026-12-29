// Native-labelled exhaustive original M1 ribbon domain; all M2 spheres, marked or unmarked.
const stage=(()=>{const out={},lists=[];for(let a=2;a<=14;a++)for(let b=a;b<=14;b++)for(let c=b;c<=14;c++){let d=14-a-b-c;if(d>=c)lists.push([a,b,c,d])}
const P=[];function pt(p,m){if(p.length===4){P.push(p);return}for(let i=0;i<=m+1;i++)pt(p.concat(i),Math.max(m,i))}pt([0],0);
for(let d of lists){let v=[],rho=[],base=[],q=0;d.forEach((k,i)=>{base.push(q);for(let j=0;j<k;j++){v.push(i);rho.push(q+(j+1)%k)}q+=k});let t=Array(14).fill(-1),R=out[d.join("-")]={cap:0,rows:0,patterns:{},keys:[]};
function solve(){let x=t.indexOf(-1);if(x>=0){for(let y=x+1;y<14;y++)if(t[y]<0){t[x]=y;t[y]=x;solve();t[x]=t[y]=-1}return}
let got=1,last=0;while(got!==last){last=got;for(let i=0;i<14;i++)if(got>>v[i]&1)got|=1<<v[t[i]]}if(got!==15)return;let cs=[],seen=0;for(let i=0;i<14;i++)if(!(seen>>i&1)){let c=[],x=i;do{seen|=1<<x;c.push(x);x=rho[t[x]]}while(x!==i);cs.push(c)}if(cs.map(c=>c.length).sort((a,b)=>a-b).join()!=="4,4,6")return;R.cap++;
let F=cs.find(c=>c.length===6),E=[0,1,2].map(i=>[v[F[i]],v[F[i+3]]].sort()),plist=[];
for(let p of P){if(E.some(([a,b])=>p[a]!==p[b]))continue;let groups=Array.from({length:1+Math.max(...p)},()=>[]);for(let i=0;i<4;i++)groups[p[i]].push(i);let D=groups.map(g=>g.reduce((s,i)=>s+2*d[i]-4,0));if(D.some(x=>x%4))continue;
for(let f=0;f<groups.length;f++)if(D[f]>0){let opts=groups.map((g,j)=>{let r=2+D[j]/4,eps=+(j===f),a=[];for(let m=0;m<=8&&m<=r-eps;m+=2){let e=2*r+eps-3*m/2,n=e+2-r,rem=n-g.length;if(rem<0||2*e!==g.reduce((s,i)=>s+d[i],0)+2*rem)continue;if(m===0){let good=false;for(let color=0;color<16;color++){if(E.some(([a,b])=>p[a]===j&&(color>>a&1)===(color>>b&1)))continue;let s=[0,0];for(let i of g)s[color>>i&1]+=d[i];if(s.every(k=>k<=e&&(e-k)%2===0)){good=true;break}}if(!good)continue}a.push(m)}return a});
if(opts.some(a=>!a.length))continue;function sel(m){if(m.length===opts.length){if(m.reduce((s,x)=>s+x,0)<=8)plist.push([p,f,m]);return}for(let z of opts[m.length])sel(m.concat(z))}sel([]);}
}
if(plist.length){R.rows++;R.keys.push([t.map(x=>String.fromCharCode(97+x)).join(""),plist]);for(let z of plist){let k=E.map(x=>x.join("")).sort().join("/")+"|"+z[0].join("")+"|"+z[1]+"|"+z[2].join("");R.patterns[k]=(R.patterns[k]||0)+1}}
}solve();
}return out;})();
const grp=(()=>{const input=stage;const groups={},rows={};for(let [l,R] of Object.entries(input)){let d=l.split("-").map(Number),v=[],rho=[],base=[],p=0;d.forEach((k,i)=>{base.push(p);for(let j=0;j<k;j++){v.push(i);rho.push(p+(j+1)%k)}p+=k});let rr=rows[l]=[];
for(let [str,plist] of R.keys){let t=[...str].map(c=>c.charCodeAt(0)-97),cs=[],seen=0;for(let i=0;i<14;i++)if(!(seen>>i&1)){let c=[],x=i;do{seen|=1<<x;c.push(x);x=rho[t[x]]}while(x!==i);cs.push(c)}let F=cs.find(c=>c.length===6),E=[0,1,2].map(i=>[F[i],F[i+3]]);
for(let [part,f,marks] of plist){let gs=marks.map((m,j)=>{let inc=d.map((_,i)=>i).filter(i=>part[i]===j),nd=inc.map(i=>d[i]),D=nd.reduce((s,x)=>s+2*x-4,0),r=2+D/4,eps=+(j===f),e=2*r+eps-3*m/2,n=e+2-r,dd=nd.concat(Array(n-nd.length).fill(2)),bb=[],p1=0;dd.forEach(k=>{bb.push(p1);p1+=k});let fixed=E.filter(([a,b])=>part[v[a]]===j),pat=null,best=null;function sh(s){if(s.length<inc.length){for(let x=0;x<nd[s.length];x++)sh(s.concat(x));return}let img=Array(14).fill(-1);inc.forEach((z,i)=>{for(let k=0;k<nd[i];k++)img[base[z]+k]=bb[i]+(k+s[i])%nd[i]});let k=fixed.map(pair=>pair.map(x=>img[x]).sort((a,b)=>a-b).join(",")).sort().join(";");if(pat===null||k<pat){pat=k;best=img}}sh([]);
let cap=Array(m).fill(1).concat(Array(r-m-eps).fill(4),eps?[6]:[]),gkey=dd.join(",")+"|"+cap.join(",")+"|"+inc.length+"|"+pat;let g=groups[gkey]||(groups[gkey]={dd,cap,shared:inc.length,pat,mul:0});g.mul++;
return [gkey,best];
});rr.push([str,part,f,marks,gs]);}
}}
return {groups,rows};})();
const comp=(()=>{const input=grp.groups;const out={};for(let [k,o] of Object.entries(input)){let d=o.dd,n=d.length,rho=[],inv=[],v=[],p=0;d.forEach((a,i)=>{for(let j=0;j<a;j++){v.push(i);rho.push(p+(j+1)%a);inv.push(p+(j+a-1)%a)}p+=a});let E=o.pat?o.pat.split(";").map(s=>s.split(",").map(Number)):[],t=Array(p).fill(-1);for(let [a,b] of E){t[a]=b;t[b]=a}
let R=out[k]={all:0,conn:0,fit:0,hex:{}};let want=o.cap.join(","),marked=o.cap.includes(1),hasHex=o.cap.includes(6);
function test(){R.all++;let got=1,last=0;while(got!==last){last=got;for(let i=0;i<p;i++)if(got>>v[i]&1)got|=1<<v[t[i]]}if(got!==(1<<n)-1)return;R.conn++;let C=[],seen=0;for(let i=0;i<p;i++)if(!(seen>>i&1)){let c=[],x=i;do{seen|=1<<x;c.push(x);x=rho[t[x]]}while(x!==i);C.push(c)}if(C.map(c=>c.length).sort((a,b)=>a-b).join()!==want)return;R.fit++;if(hasHex){let F=C.find(c=>c.length===6),k=[0,1,2].map(i=>[inv[F[i]],inv[F[i+3]]].sort((a,b)=>a-b).join(",")).sort().join(";");R.hex[k]=(R.hex[k]||0)+1}}
if(marked){function rec(){let a=t.indexOf(-1);if(a<0){test();return}for(let b=a+1;b<p;b++)if(t[b]<0){t[a]=b;t[b]=a;rec();t[a]=t[b]=-1}}rec()}
else for(let mask=0;mask<(1<<n);mask++){if(mask&1||d.reduce((s,x,i)=>s+((mask>>i&1)?x:0),0)!==p/2)continue;if(E.some(([a,b])=>(mask>>v[a]&1)===(mask>>v[b]&1)))continue;let bad=false;for(let i=o.shared+1;i<n;i++)if((mask>>(i-1)&1)>(mask>>i&1))bad=true;if(bad)continue;let a=[],b=[];for(let i=0;i<p;i++)if(t[i]<0)((mask>>v[i]&1)?b:a).push(i);function rec(i){if(i===a.length){test();return}for(let y of b)if(t[y]<0){let x=a[i];t[x]=y;t[y]=x;rec(i+1);t[x]=t[y]=-1}}rec(0)}
}return out;})();
const fin=(()=>{let out={};for(let [l,rows] of Object.entries(grp.rows)){let R=out[l]={rows:rows.length,groupOK:0,pass:0,patterns:{},keys:[],raw:[]};for(let [str,p,f,m,gs] of rows){if(gs.some(([k])=>!comp[k].fit)){R.raw.push([str,p,f,m,0,0]);continue}R.groupOK++;let [k,img]=gs[f],t=[...str].map(x=>x.charCodeAt(0)-97),back=[];img.forEach((x,i)=>{if(x>=0)back[x]=i});let fits=[];for(let [pat,c] of Object.entries(comp[k].hex)){let E=pat.split(";").map(s=>s.split(",").map(Number));if(E.some(([a,b])=>(back[a]===undefined)!==(back[b]===undefined)||back[a]!==undefined&&t[back[a]]!==back[b]))continue;fits.push([pat,c])}R.raw.push([str,p,f,m,1,fits.reduce((s,z)=>s+z[1],0)]);if(fits.length){R.pass++;let key=p.join("")+"|"+f+"|"+m.join("");R.patterns[key]=(R.patterns[key]||0)+1;R.keys.push([str,p,f,m,gs,fits])}}
}return out;})();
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