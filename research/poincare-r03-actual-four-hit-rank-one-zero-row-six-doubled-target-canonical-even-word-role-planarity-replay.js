// R662 exact canonical rank-one zero-row six-doubled-target necessary role sieve, t=8 k=6<t.
// Each genuine M parity subsequence has three labels each doubled. Count only necessary patterns, not diagrams.
const k=6,T=12;
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n};
const MP=y=>+(y>=3);
const Words=[];
function gen(a="",n=[0,0,0],top=-1){
 if(a.length===6){Words.push(a);return}
 for(let y=0;y<=Math.min(2,top+1);y++)if(n[y]<2){n[y]++;gen(a+y,n,Math.max(y,top));n[y]--}
}
gen();if(Words.length!==15)throw Error("canonical word count");
let W=[];for(let u of Words)for(let v of Words)W.push([...u].flatMap((c,i)=>[+c,+v[i]+3]));
if(W.length!==225)throw Error("word count");
function stats(w){
 const I=Array.from({length:k},(_,y)=>[w.indexOf(y),w.lastIndexOf(y)]),short=[],block=[],par=[],rev=[],tri=[],chg=[];
 for(let i=0;i<T-2;i++)if(w[i]===w[i+2])short.push([w[i],w[i+1],i]);
 for(let i=0;i<T-3;i++)if(w[i]===w[i+2]&&w[i+1]===w[i+3])block.push([w[i],w[i+1],i]);
 for(let i=0;i<T-1;i++)for(let j=i+2;j<T-1;j++){
  if(w[i]===w[j]&&w[i+1]===w[j+1])par.push([w[i],w[i+1],i,j]);
  if(w[i]===w[j+1]&&w[i+1]===w[j])rev.push([w[i],w[i+1],i,j]);
 }
 for(let i=0;i<T-2;i++)if(new Set(w.slice(i,i+3)).size===3)for(let j=i+3;j<T-2;j++){
  if(w[i+1]===w[j+1]&&((w[i]===w[j]&&w[i+2]===w[j+2])||(w[i]===w[j+2]&&w[i+2]===w[j])))tri.push([w[i],w[i+1],w[i+2],i,j]);
 }
 for(let y=0;y<k;y++)chg[y]=I.map(([u,v],z)=>+(z!==y&&((I[y][0]<u&&u<I[y][1])!==(I[y][0]<v&&v<I[y][1]))));
 return {I,short,block,par,rev,tri,chg};
}
function planMember(w,M,roles,r){
 // Actual stand-alone ordered M arc graph. At nonshared visits retain its degree-two A-crossing point;
 // at each genuine shared selfpoint try both actual opposite-through cyclic rotations.
 const S=w.map((y,j)=>({y,j,self:roles[y]===r})),own=[...new Set(S.filter(s=>s.self).map(s=>s.y))],h=own.length;
 const E=T+1,D=2*E,inn=S.map((v,j)=>2*j+1),out=S.map((v,j)=>2*(j+1));
 const end=[0,D-1],base=Array(D).fill(-1),weight=Array(D).fill(1),cx=Array(D).fill(-1);
 base[end[0]^1]=end[0];base[end[1]^1]=end[1];
 // M=P: role0 has two cuff ends, role1 two singleton ends.
 // M=E: role0 first cuff/end singleton; role1 first singleton/end cuff.
 if(M===0&&r===0){weight[end[0]]=weight[end[1]]=0}
 if(M===1)weight[end[r]]=0; // role0 first cuff, role1 last cuff
 for(let q of S)if(!q.self){base[inn[q.j]^1]=out[q.j];base[out[q.j]^1]=inn[q.j];cx[inn[q.j]]=cx[out[q.j]]=q.j;}
 let outStates=[];
 for(let mask=0;mask<1<<h;mask++){
  let F=base.slice();
  own.forEach((y,i)=>{
   let j=w.indexOf(y),k=w.lastIndexOf(y),R=[out[j],out[k],inn[j],inn[k]];
   if(mask>>i&1)[R[1],R[3]]=[R[3],R[1]];
   for(let t=0;t<4;t++)F[R[t]^1]=R[(t+1)%4];
  });
  if(F.includes(-1)||new Set(F).size!==D)throw Error("rotation");
  let faces=[],id=Array(D).fill(-1);
  for(let d=0;d<D;d++)if(id[d]<0){
   let x=d,ray=[],wt=0,l=0;do{id[x]=faces.length;l++;wt+=weight[x];if(cx[x]>=0)ray.push(cx[x]);x=F[x]}while(x!==d);
   faces.push({l,wt,ray});
  }
  // Standalone interval curve graph: h+2 degree4/tip ends plus degree2 points, Euler on sphere F=h+1.
  if(faces.length!==h+1)continue;
  let ext=M===0?(r===0?(id[end[0]]===id[end[1]]?[id[end[0]]]:[]):faces.map((_,i)=>i)):[id[end[r]]];
  for(let e of ext){
   // An actual bounded face with no nonshared A point has no crossing arc into it.
   // Full connected display cannot have an isolated interior component there; it is an actual original root face.
   if(faces.some((f,i)=>i!==e&&f.ray.length===0&&(f.wt<4||f.wt%2)))continue;
   outStates.push({mask,e,faces});
  }
 }
 return outStates;
}
function crossColor(w,stats,roles,plans,mask){
 // M=E, A=P. At the two nonshared visits of each doubled label, A_R occupies just one physical point.
 // mask bit selects which true occurrence is A_R (0 early, 1 late).
 const radial=j=>((mask>>w[j])&1)===+(j===stats.I[w[j]][1]);
 let good=[[],[]];
 for(let r=0;r<2;r++)for(let P of plans[r]){
  let odd=0,ok=true;
  for(let i=0;i<P.faces.length;i++)if(i!==P.e){
   let f=P.faces[i],a=f.ray.filter(radial).length;
   if(a%2){ok=false;break}
   odd+=(f.ray.length-a)%2;
  }
  if(ok)good[r].push(odd);
 }
 if(!good[0].length||!good[1].length)return false;
 // Both M members have a true cuff endpoint and are disjoint, so their bounded complementary faces are disjoint.
 // At most two such faces can carry odd endpoint parity of the actual A_J (only two singleton ends).
 return good[0].some(a=>good[1].some(b=>a+b<=2));
}
const counters=["raw","constant","doubleblock","twoshort","block","parallel","reversed","triple","short","terminal","gauss","mode","planar","radial"];
function one(M,which){
 // which: H=homogeneous, B=balanced heterogeneous, U=unbalanced heterogeneous.
 let n=Object.fromEntries(counters.map(x=>[x,0])),ret=[];
 for(let w of W){const S=stats(w);for(let mask=0;mask<(1<<k);mask++){
  n.raw++;let r=Array.from({length:k},(_,y)=>mask>>y&1);
  if(mask===0||mask===(1<<k)-1){n.constant++;continue}
  if(S.block.length>1){n.doubleblock++;continue}
  if(S.short.some(([x,y],i)=>S.short.some(([z,v],j)=>i!==j&&y===v&&x!==z))){n.twoshort++;continue}
  if(S.block.length&&(which!=="H"||S.block.some(([x,y])=>r[x]===r[y]))){n.block++;continue}
  if(S.par.some(([x,y])=>r[x]===r[y])){n.parallel++;continue}
  let bad=false;
  for(let [x,y,i,j] of S.rev)if(r[x]===r[y]){
   if(M===1||r[x]===0){bad=true;break}
   // M=P singleton. A=E both cuff-ended members outside; any nonshared visit on outer x continuation
   // is an A crossing outside, forcing both true singleton terminals outside. Also a common selfpoint
   // on middle and outer continuations forces their sides identical (else disconnected or contact-free).
   let outer=q=>q<i||q>j+1,mid=q=>q>i+1&&q<j;
   if(w.some((z,q)=>outer(q)&&r[z]!==r[x])){bad=true;break}
   for(let z=0;z<k;z++)if(r[z]===r[x]&&((outer(S.I[z][0])&&mid(S.I[z][1]))||(outer(S.I[z][1])&&mid(S.I[z][0]))))bad=true;
   if(bad)break;
  }
  if(bad){n.reversed++;continue}
  if(S.tri.some(([x,y,z])=>r[x]===r[z]&&r[x]!==r[y])){n.triple++;continue}
  if(M===0&&S.short.some(([x,y])=>r[x]===r[y]&&r[x]===0)){n.short++;continue}
  let terminals=[...new Set([...S.block.flatMap(([x,y])=>[x,y]),...S.short.filter(([x,y])=>r[x]!==r[y]).map(([x,y])=>y)])];
  if(terminals.length>2){n.terminal++;continue}
  if(M===0&&r.some((a,y)=>a===0&&S.chg[y].reduce((s,v,z)=>s+(r[z]===0?v:0),0)%2)){n.gauss++;continue}
  let Arow=r.map((z,y)=>z^MP(y)),sp=pop(Arow.reduce((a,b,j)=>a|(b<<j),0));
  if(which==="B"&&sp!==3||which==="U"&&sp!==0&&sp!==6){n.mode++;continue}
  let AP=which==="H"?r.map((_,y)=>MP(y)):Arow;
  if(terminals.length===2&&AP[terminals[0]]===AP[terminals[1]]){n.mode++;continue}
  const plans=[planMember(w,M,r,0),planMember(w,M,r,1)];
  if(plans.some(a=>!a.length)){n.planar++;continue}
  // M=E: actual signed/unsigned full proper A_R cannot have odd intersections into a bounded M-face.
  // One actual A_R point per doubled target. Need one mask compatible with both true standalone M rotations.
  let u=0;if(M===1){for(let a=0;a<1<<k;a++)if(crossColor(w,S,r,plans,a))u++;if(!u){n.radial++;continue}}
  ret.push({w:w.join(""),r:r.join(""),term:terminals,plans:plans.map(a=>a.length),radialAssignments:u});
 }}
 return {M,which,n,survivors:ret.length,words:new Set(ret.map(a=>a.w)).size,ret};
}
for(let M of [0,1])for(let c of ["H","B","U"]){let z=one(M,c);console.log(JSON.stringify(z));}
