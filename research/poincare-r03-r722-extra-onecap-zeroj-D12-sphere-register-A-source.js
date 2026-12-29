// Native-labelled canonical actual F_L rim gauge; no O side on F.
const ds=[4,3,2,2,4,3,2,2],v=[],rho=[],rinv=[],start=[];let b=0;
for(let i=0;i<ds.length;i++){start.push(b);for(let j=0;j<ds[i];j++){v.push(i);rho.push(b+(j+1)%ds[i]);rinv.push(b+(j+ds[i]-1)%ds[i])}b+=ds[i]}
const plus=[[start[1],start[2],start[3]]];for(let k of [1,2]){plus.push([start[1],start[1]+k,start[2]]);plus.push([start[1],start[2],start[1]+k])}
const minus=[];for(let h=0;h<3;h++){let q=[],s=[start[6],start[7]];for(let k=0;k<3;k++)q.push(k===h?start[5]:s.shift());minus.push(q)}
for(let sq=0;sq<3;sq++)for(let k of [1,2]){let q=[],hs=[start[5],start[5]+k];for(let i=0;i<3;i++)q.push(i===sq?start[6]:hs.shift());minus.push(q)}
let out={patterns:[],survivors:[],hist:{}};
for(let P of plus)for(let M of minus){
const F=P.flatMap((a,i)=>[a,M[i]]),fixed=Array(22).fill(-1);let ok=true;
for(let i=0;i<6;i++){let a=F[i],c=rinv[F[(i+1)%6]];if(a===c||((v[a]<4)===(v[c]<4))){ok=false;break}
if((fixed[a]!==-1&&fixed[a]!==c)||(fixed[c]!==-1&&fixed[c]!==a)){ok=false;break}fixed[a]=c;fixed[c]=a}
let R={F,Flabels:F.map(i=>v[i]),ok,total:0,connected:0,sphere:0,hist:{}};out.patterns.push(R);if(!ok)continue;
let L=[],N=[];for(let i=0;i<22;i++)if(fixed[i]<0)(v[i]<4?L:N).push(i);if(L.length!==N.length)throw Error("color");
let tau=fixed.slice();
function rec(j,unused){if(j<L.length){let a=L[j];for(let k=0;k<unused.length;k++){let c=unused[k];tau[a]=c;tau[c]=a;rec(j+1,unused.slice(0,k).concat(unused.slice(k+1)));tau[a]=tau[c]=-1}return}
R.total++;let got=new Set([0]);for(let t=0;t<8;t++)for(let i=0;i<22;i++)if(got.has(v[i]))got.add(v[tau[i]]);if(got.size!==8)return;R.connected++;
let cs=[],seen=Array(22).fill(false);for(let i=0;i<22;i++)if(!seen[i]){let z=[],a=i;do{seen[a]=true;z.push(a);a=rho[tau[a]]}while(a!==i);cs.push(z)}
const rim=cs.map(c=>c.length).sort((a,b)=>a-b).join();R.hist[rim]=(R.hist[rim]||0)+1;out.hist[rim]=(out.hist[rim]||0)+1;
if(rim==="4,4,4,4,6"){R.sphere++;out.survivors.push({F: F.slice(),tau:tau.join(",")})}
}rec(0,N)}
return out;