
const inv=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const sg=(w,x)=>[...w].reduce((s,y)=>s+(y===x?1:y===inv(x)?-1:0),0);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(z=>[x,...z])):[[]]}
function go(w){const scar=Object.fromEntries([..."xXyY"].map(x=>[x,[]]));const mate=[],edge=[],rot=[];let k=0;
 const dx=sg(w,"y"),dy=-sg(w,"x"),Ds=[dx,dy];
 for(let i=0;i<w.length;i++){const x=w[i];scar[x].push(2*k);scar[inv(x)].push(2*k+1);mate.push(2*k+1,2*k);const j=k+(i===w.length-1?1-w.length:1);edge[2*k+1]=2*j;edge[2*j]=2*k+1;++k}
 const P=[..."xy"].map(x=>{const[a,...zz]=scar[x];return perms(zz).map(p=>[a,...p]);});let tries=0,sphere=0,con=0,degree={},examples={};
 function f(d){if(d===2){let nf=0,F=Array(2*k).fill(-1);++tries;
 for(let i=0;i<2*k;i++){if(F[i]>=0)continue;let j=i;while(F[j]<0){F[j]=nf;j=rot[edge[j]]}++nf}
 if(nf!==k-2)return;++sphere;
 const g=Array.from({length:nf},()=>[]);
 for(const [z,name] of [..."xy"].entries())for(const a of scar[name]){
  const x=F[edge[a]],m=Ds[z]&1?mate[a]:mate[rot[a]],y=F[edge[m]];
  g[x].push([y,Ds[z]]);
  g[y].push([x,-Ds[z]]);
 }
 const D=new Map([[0,0]]),Q=[0];let e=0;
 for(let j=0;j<Q.length;j++){const x=Q[j];for(const [y,d] of g[x]){if(!D.has(y)){D.set(y,D.get(x)+d);Q.push(y);}else e=gcd(e,D.get(x)+d-D.get(y));}}
 if(Q.length!==nf){degree["nc"]=(degree.nc||0)+1;return;}
 ++con;degree[e]=(degree[e]||0)+1;examples[e]??={rot:rot.slice(),seam:g,dist:[...D]};
 return;}
 for(const o of P[d]){for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length];rot[a]=b;if(Ds[d]&1)rot[mate[a]]=mate[b];else rot[mate[b]]=mate[a];}f(d+1);}}
 f(0);return {dx,dy,tries,sphere,con,degree,examples};}
function run(){
 const words=["XXYXXyxYxxyy","XXYXXyyxxYxy","XXYXyxxYxxyy","XXYYxxyxYXXy"];
 return words.map(w=>{
  const {examples,...data}=go(w);
  if(data.tries!==17280||data.sphere!==2||data.con!==2||data.degree[1]!==2)
   throw Error("unexpected marked peripheral census "+w);
  return {w,...data};
 });
}
module.exports={run};

