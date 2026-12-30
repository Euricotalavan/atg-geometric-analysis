return function(){
const distributions=[];for(let m=1;m<=3;m++)for(let z=0;z<4;z++){let cc=Array(m).fill(2);if(z>=1){cc[0]+=2*z;if(m>1)cc.sort((a,b)=>a-b);}let sum=cc.reduce((a,b)=>a+b,0);if(sum<=6)for(let i=0;i<=6-sum;i++)distributions.push([i,6-sum-i,...cc]);}
distributions.sort((a,b)=>a.length-b.length||a.slice(2).join(',').localeCompare(b.slice(2).join(','))||a[0]-b[0]); // reorder below to A case order
const ordCircs=['2','4','6','2,2','2,4','2,2,2'];distributions.sort((a,b)=>ordCircs.indexOf(a.slice(2).join(','))-ordCircs.indexOf(b.slice(2).join(','))||a[0]-b[0]);
const orders=[];for(let a=7;a<=9;a++)for(let b=7;b<=9;b++)for(let c=7;c<=9;c++)if(new Set([a,b,c]).size===3)orders.push([6,a,b,c]);
const ans=[];
for(const lengths of distributions){const stats={rot:0,componentOK:0,planar:0,pureOK:0,signedOK:0,connectedPlanar:0,disconnectedPlanar:0,connectedPure:0,disconnectedPure:0},raw=[];
for(let sr=0;sr<=1;sr++)for(let sc=0;sc<=1;sc++){
const types=[];for(let i=0;i<lengths.length;i++)for(let j=0;j<lengths[i];j++)types.push((j+(i===0?sr:i===1?sc:0))%2);
if(types.reduce((a,b)=>a+b,0)!==3)continue;
const endpoint=[1-sr,((lengths[0]+sr)%2),1-sc,((lengths[1]+sc)%2)];
// k>0 end opposite of sr+k-1, equal sr+k mod2; k=0 end sr.
const rorders=orders.filter(O=>O.every((v,i)=>endpoint[v-6]!==endpoint[O[(i+1)%4]-6]));
for(let ass=0;ass<64;ass++){
let vx=[0,0], pos=0, paths=[];
for(let i=0;i<lengths.length;i++){
 let left=[],right=[];
 for(let j=0;j<lengths[i];j++){
 const sign=types[pos], k=vx[sign]++;
 let a=k===0?0:k===1?0:1,b=k===0?1:2;
 if(ass&(1<<pos)){let tmp=a;a=b;b=tmp;}pos++;
 left.push(a+3*sign);right.push(b+3*sign);
 }
 if(i===0){left=[6,...left,7];right=[10,...right,11]}
 if(i===1){left=[8,...left,12];right=[13,...right,9]}
 paths.push(left,right);
}
// each half-edge is a token belonging to one oriented path visit, encoded with side i/o
const mates=new Map(),vertex=new Map(), at=Array.from({length:14},()=>[]), lines=Array.from({length:6},()=>[]);
const tag=(k,j,io)=>k+":"+j+":"+io;
for(let k=0;k<paths.length;k++){
 const p=paths[k],circ=k>=4;
 for(let j=0;j<p.length;j++){
 const v=p[j],ii=(j>0||circ)?tag(k,j,'i'):null,oo=(j<p.length-1||circ)?tag(k,j,'o'):null;
 for(const z of [ii,oo])if(z!==null){vertex.set(z,v);at[v].push(z);}
 if(v<6)lines[v].push({ii,oo,k,j,partner:paths[k^1][j]});
 if(oo!==null){const end=tag(k,(j+1)%p.length,'i');mates.set(oo,end);mates.set(end,oo);}
 }
}
for(const O of rorders){
const Vmap=new Map(vertex),mate=new Map(mates), places=at.map(a=>a.slice());
for(let j=0;j<4;j++){let t=O[j],u=O[(j+1)%4],s='B'+j+'+',r='B'+j+'-';Vmap.set(s,t);Vmap.set(r,u);mate.set(s,r);mate.set(r,s);}
for(let j=0;j<4;j++){places[O[j]]=['B'+((j+3)%4)+'-','B'+j+'+',at[O[j]][0]];}
const groups=[],group=Array(14).fill(-1);
for(let v=0;v<14;v++)if(group[v]<0){let g=new Set([v]),old=-1;while(g.size!==old){old=g.size;for(const [d,s] of Vmap)if(g.has(s))g.add(Vmap.get(mate.get(d)));}for(const u of g)group[u]=groups.length;groups.push(g);}
const base=group[6],extra=group[10], good=groups.length===1||(groups.length===2&&extra!==base&&group[11]===extra);
for(let rr=0;rr<64;rr++){
stats.rot++;if(!good)continue;stats.componentOK++;
const R=places.map(p=>p.slice());
for(let v=0;v<6;v++){const [u,w]=lines[v];R[v]=(rr&(1<<v))?[u.ii,w.oo,u.oo,w.ii]:[u.ii,w.ii,u.oo,w.oo];}
let remain=new Set(Vmap.keys()), FF=groups.map(()=>[]);
while(remain.size){let cur=remain.values().next().value,first=cur,face=[];do{remain.delete(cur);face.push(cur);const rev=mate.get(cur),r=R[Vmap.get(rev)];cur=r[(r.indexOf(rev)+1)%r.length];}while(cur!==first);FF[group[Vmap.get(first)]].push(face);}
let ok=true;
for(let i=0;i<groups.length;i++){let twice=0;for(const v of Vmap.values())if(group[v]===i)twice++;if(groups[i].size-twice/2+FF[i].length!==2)ok=false;}
if(!ok)continue;
const outer=FF[base].findIndex(f=>f.length===4&&f.every(z=>z[0]==='B'&&z.endsWith('+')));if(outer<0)throw Error('outer missing');
stats.planar++;stats[groups.length===1?'connectedPlanar':'disconnectedPlanar']++;
const pure=(f)=>f.length===2&&(f.every(z=>Vmap.get(z)<6)||f.every(z=>{let i=Vmap.get(z);return i>=6&&i<10}));
const n=FF.map((fs,i)=>fs.filter((f,j)=>!(i===base&&j===outer)&&pure(f)).length);
if(groups.length===1?n[base]>0:n[base]>1||n[extra]>1)continue;
stats.pureOK++;stats[groups.length===1?'connectedPure':'disconnectedPure']++;
let pass=[];
for(let ss=0;ss<(1<<(lengths.length-1));ss++){
const sign=(k)=>Math.floor(k/2)===lengths.length-1?1:((ss>>Math.floor(k/2))&1)?-1:1;
const D=lines.map(([u,w],v)=>{
 let r=R[v],cross=r[(r.indexOf(u.oo)+1)%4]===w.oo?1:-1;
 const p=u.partner,q=w.partner, vdm=(p-v)*(q-v)*(q-p);
 return cross*sign(u.k)*sign(w.k)*(u.k%2?-1:1)*(w.k%2?-1:1)*Math.sign(vdm);
});
if(D[0]===D[1]&&D[1]===D[2]&&D[3]===D[4]&&D[4]===D[5])pass.push({ss,D});}
if(pass.length){stats.signedOK++; // should be none; emit diagnostics if any
raw.push({sr,sc,assign:ass,ord:O,rr,paths,pass,faces:FF.map(fs=>fs.map(f=>f.map(z=>Vmap.get(z))))});}
}
}
}}
ans.push({lens:lengths,totals:stats,raw});}
return ans;
}()