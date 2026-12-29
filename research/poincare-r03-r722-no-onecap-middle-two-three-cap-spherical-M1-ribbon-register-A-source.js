// Necessary native-labelled ribbon and opposite M1 sphere group/degree register.
const lists=[];for(let a=2;a<=14;a++)for(let b=a;b<=14;b++)for(let c=b;c<=14;c++){let d=14-a-b-c;if(d>=c)lists.push([a,b,c,d])}
const parts=[];function partition(p,m){if(p.length===4){parts.push(p);return}for(let j=0;j<=m+1;j++)partition(p.concat(j),Math.max(m,j))}partition([0],0);
function group(d,E){for(const p of parts){if(E.some(([a,b])=>p[a]!==p[b]))continue;let g=1+Math.max(...p),D=Array(g).fill(0);for(let i=0;i<4;i++)D[p[i]]+=2*d[i]-4;if(D.some(q=>q%4))continue;for(let f=0;f<g;f++)if(D[f]>0){let e=D.map((q,j)=>4+q/2+(j===f?1:0));for(let mask=0;mask<16;mask++){if(E.some(([a,b])=>((mask>>a)&1)===((mask>>b)&1)))continue;let s=Array.from({length:g},()=>[0,0]);for(let j=0;j<4;j++)s[p[j]][(mask>>j)&1]+=d[j];if(s.every((z,i)=>z.every(q=>q<=e[i]&&(e[i]-q)%2===0)))return true}}}return false}
const out={};for(const d of lists){let v=[],rho=[],base=0;for(let i=0;i<4;i++){for(let j=0;j<d[i];j++){v.push(i);rho.push(base+(j+1)%d[i])}base+=d[i]}
let tau=Array(14).fill(-1),R={all:0,cap:0,noSelf:0,group:0,h:{},surv:{},keys:[]};
function run(){let a=tau.indexOf(-1);if(a>=0){for(let j=a+1;j<14;j++)if(tau[j]<0){tau[a]=j;tau[j]=a;run();tau[a]=tau[j]=-1}return}R.all++;
let got=new Set([0]);for(let k=0;k<4;k++)for(let j=0;j<14;j++)if(got.has(v[j]))got.add(v[tau[j]]);if(got.size!==4)return;
let cs=[],seen=Array(14).fill(false);for(let j=0;j<14;j++)if(!seen[j]){let c=[],x=j;do{seen[x]=true;c.push(x);x=rho[tau[x]]}while(x!==j);cs.push(c)}
if(cs.map(c=>c.length).sort((a,b)=>a-b).join()!=="4,4,6")return;R.cap++;
let F=cs.find(c=>c.length===6),E=[0,1,2].map(i=>[v[F[i]],v[F[i+3]]].sort()),key=E.map(x=>x.join("")).sort().join("/");
if(E.some(x=>x[0]===x[1]))return;R.noSelf++;R.h[key]=(R.h[key]||0)+1;if(!group(d,E))return;R.group++;R.surv[key]=(R.surv[key]||0)+1;R.keys.push(tau.map(q=>String.fromCharCode(97+q)).join(""));
}run();out[d.join()]=R}return out;