// R693 independent integer-dart implementation of actual t4 necessary domain.
// No code from primary enumerator. Execute with new Function(source)().
const neg=0,pos=1;
const H=(v,k,s)=>6*v+2*k+s;
const vOf=h=>Math.floor(h/6),axis=h=>Math.floor((h%6)/2),sg=h=>h&1;
const P=(v,i,k,s)=>12*v+4*i+2*(k===(i+1)%3?0:1)+s;
const pv=d=>Math.floor(d/12),psheet=d=>Math.floor(d%12/4),paxis=d=>(psheet(d)+1+Math.floor((d%4)/2))%3;
const project=d=>H(pv(d),paxis(d),d&1);
const perms=(a)=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(b=>[x,...b])):[[]];
const allPerm=perms([0,1,2,3,4,5]);
const orientations=Array.from({length:16},(_,i)=>i);
function pair(a,h,k){if(a[h]!==-1||a[k]!==-1||h===k)throw Error("pair");a[h]=k;a[k]=h;}
function ribbon(A,orders,verts,lim){
 // Cyclic orientation supplied counterclockwise; trace the left side using prev[alpha].
 let next=new Int16Array(lim).fill(-1),prev=new Int16Array(lim).fill(-1);
 let darts=[];
 for(let o of orders)for(let i=0;i<o.length;i++){
  let h=o[i];if(next[h]>=0)throw Error("rotation repetition");
  next[h]=o[(i+1)%o.length];prev[h]=o[(i+o.length-1)%o.length];darts.push(h);
 }
 let comp=new Int16Array(lim).fill(-1),cs=[];
 for(let h of darts)if(comp[h]<0){
  let q=[h],j=cs.length;comp[h]=j;let V=new Set();
  for(let i=0;i<q.length;i++){let d=q[i];V.add(verts(d));for(let z of [next[d],A[d]]){if(z<0||next[z]<0)throw Error("edge outside ribbon");if(comp[z]<0){comp[z]=j;q.push(z);}else if(comp[z]!==j)throw Error("component");}}
  cs.push({V:V.size,E:q.length/2,faces:[]});
 }
 let ff=new Int16Array(lim).fill(-1),faces=[],turn=new Int16Array(lim).fill(-1);
 for(let h of darts)turn[h]=prev[A[h]];
 for(let h of darts)if(ff[h]<0){let j=faces.length,c=comp[h],f=[],d=h;do{
  if(ff[d]>=0||comp[d]!==c)throw Error("boundary orbit");ff[d]=j;f.push(d);d=turn[d];
 }while(d!==h);faces.push(f);cs[c].faces.push(j);}
 for(let c of cs){let n=2-c.V+c.E-c.faces.length;if(n<0||n%2)throw Error("nonorientable or bad genus");c.g=n/2;}
 return {faces,ff,turn,comp,cs};
}
function lens(F){return F.faces.map(x=>x.length).sort((a,b)=>a-b).join(",");}
function lowerRot(eps,lev){
 let by=[[[0,neg],[1,neg],[2,neg]],[[0,pos],[2,neg],[1,pos],[0,neg],[2,pos],[1,neg]],[[0,pos],[1,pos],[2,pos]]][lev];
 return Array.from({length:4},(_,v)=>{let o=by.map(([k,s])=>H(v,k,s));return eps>>v&1?o.reverse():o;});
}
function physRot(eps){
 let out=[];
 for(let v=0;v<4;v++)for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3,o=[P(v,i,j,pos),P(v,i,k,pos),P(v,i,j,neg),P(v,i,k,neg)];out.push(eps>>v&1?o.reverse():o);}
 return out;
}
function frame(eps,h){
 let i=axis(h),v=vOf(h),j=(i+1)%3,k=(i+2)%3;
 return eps>>v&1?[j,k]:[k,j];
}
function actualLifts(A,eps){
 let p=new Int16Array(48).fill(-1);
 for(let h=0;h<24;h++)if(h<A[h]){
  let g=A[h],u=vOf(h),v=vOf(g),i=axis(h),j=axis(g),s=sg(h),t=sg(g),[L,R]=frame(eps,h),[l,r]=frame(eps,g);
  pair(p,P(u,L,i,s),P(v,r,j,t));pair(p,P(u,R,i,s),P(v,l,j,t));
 }
 if(p.includes(-1))throw Error("unmatched physical half-ray");
 return p;
}
function t1form(F){
 let l=lens(F);
 if(F.cs.length===2&&F.cs.every(c=>c.V===2&&c.E===3&&c.g===1&&c.faces.length===1&&F.faces[c.faces[0]].length===6))return 1;
 if(F.cs.length===1&&F.cs[0].V===4&&F.cs[0].E===6){
  if(F.cs[0].g===1&&l==="4,8")return 2;
  if(F.cs[0].g===1&&l==="6,6")return 3;
  if(F.cs[0].g===0&&l==="2,2,4,4")return 4;
 }
 return 0;
}
function t3valid(F){return F.cs.length===2&&F.cs.every(c=>c.V===2&&c.E===3&&c.g===0&&c.faces.map(i=>F.faces[i].length).sort((a,b)=>a-b).join(",")==="1,1,4");}
function t2valid(F){return F.cs.length===1&&F.cs[0].V===4&&F.cs[0].E===12&&F.cs[0].g===2&&lens(F)==="4,4,4,4,4,4";}
function projection(F,p,L,form){
 let seen=Array.from({length:3},()=>new Set()),maps=[];
 for(let j=0;j<F.faces.length;j++){
  let f=F.faces[j],d0=(p[f[0]]&1)+(F.turn[f[0]]&1);
  if(f.some(h=>((p[h]&1)+(F.turn[h]&1))!==d0))return null;
  let D=L[d0],w=f.map(project),id=D.ff[w[0]];
  if(id<0||D.faces[id].length!==w.length||seen[d0].has(id))return null;
  for(let i=0;i<w.length;i++)if(D.turn[w[i]]!==w[(i+1)%w.length])return null;
  seen[d0].add(id);
  maps.push({d:d0,id,len:w.length,comp:F.comp[f[0]],short:form===4&&d0===0&&w.length===2});
 }
 if(seen.some((s,i)=>s.size!==L[i].faces.length))return null;
 return maps;
}

let R=arguments[0],out=[];
for(let z of R.survivors){
 let A=new Int16Array(24).fill(-1),U=[0,1].flatMap(v=>[0,1,2].map(k=>H(v,k,neg))),V=[2,3].flatMap(v=>[0,1,2].map(k=>H(v,k,neg)));
 for(let v=0;v<4;v++)pair(A,H(v,1,pos),H(v,2,pos));pair(A,H(0,0,pos),H(1,0,pos));pair(A,H(2,0,pos),H(3,0,pos));
 for(let i=0;i<6;i++)pair(A,U[i],V[z.perm[i]]);
 let p=actualLifts(A,z.eps),F=ribbon(p,physRot(z.eps),h=>Math.floor(h/4),48);
 let xyz=d=>[pv(d),psheet(d)],xx=[];
 for(let d=0;d<48;d++)if((d&1)===0&&d<p[d]&&psheet(d)===0&&psheet(p[d])===0)xx.push({darts:[d,p[d]],vertices:[pv(d),pv(p[d])],axes:[paxis(d),paxis(p[d])]});
 let squares=[],marks=[];
 for(let j=0;j<F.faces.length;j++){
  let f=F.faces[j],m=z.maps[j];
  if(m.d===1){
   let E=f.map(d=>({d,h:project(d),vertices:[xyz(d),xyz(p[d])],kind:(d&1)===0?"h0":paxis(d)===0?"h1-connector":psheet(d)===0&&psheet(p[d])===0?"h1-marked-loop":"h1-moving-loop"}));
   squares.push({face:j,lowerId:m.id,darts:f,vertices:f.map(xyz),edges:E,markV:E.filter(e=>e.kind==="h1-marked-loop").map(e=>e.vertices[0][0])});
  }
  if(m.d===2&&f.length===1)marks.push({v:pv(f[0]),sheet:psheet(f[0]),face:j,dart:f[0],square:F.ff[p[f[0]]]});
 }
 if(marks.length!==4||marks.some(x=>x.sheet!==0||!squares.some(y=>y.face===x.square)))throw Error("monogon");
 out.push({par:z.par,perm:z.perm,eps:z.eps,xx,squares,marks});
}
// Retain all oriented physical dart cycles, actual vertex labels, edge-kind codes and monogon adjacencies.
let codes=['h0','h1-connector','h1-marked-loop','h1-moving-loop'];
let compact=out.map(z=>({key:[z.par,z.perm,z.eps],xx:z.xx,squares:z.squares.map(q=>[q.face,q.lowerId,q.darts,q.vertices,q.edges.map(e=>codes.indexOf(e.kind)),q.markV]),marks:z.marks.map(x=>[x.v,x.sheet,x.face,x.dart,x.square]),triangles:z.squares.filter(q=>q.markV.length).map(q=>{let d=q.edges.filter(e=>e.kind!=='h1-marked-loop');return [q.markV[0],d.map(e=>e.d),d.map(e=>e.vertices[0])];})}));
for(let z of compact){if(z.xx.length||z.triangles.length!==4||new Set(z.triangles.flatMap(t=>t[2].map(v=>v.join(',')))).size!==12)throw Error('triangle roster');}
return compact;