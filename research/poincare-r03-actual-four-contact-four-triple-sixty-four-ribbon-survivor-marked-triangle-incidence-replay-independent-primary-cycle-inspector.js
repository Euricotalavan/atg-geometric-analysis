// Independent marked triangle/lower sphere inspector: use primary physical boundary cycles only.
// Physical p=18v+6i+2k+s; derive alpha from recorded left-face successor and actual CCW vertex rotation.
const V=p=>Math.floor(p/18),I=p=>Math.floor(p%18/6),K=p=>Math.floor(p%6/2),S=p=>p&1,H=p=>6*V(p)+2*K(p)+S(p);
const D=(v,i,k,s)=>18*v+6*i+2*k+s;
function canon(a){let m=Math.min(...a),i=a.indexOf(m);return a.slice(i).concat(a.slice(0,i)).join(',');}
let R=arguments[0],out=[];
for(let z of R){
 let next=[],phi=[],face=[],A=[],all=[];
 for(let v=0;v<4;v++)for(let i=0;i<3;i++){
  let j=(i+1)%3,k=(i+2)%3,o=[D(v,i,j,1),D(v,i,k,1),D(v,i,j,0),D(v,i,k,0)];
  if(z.eps>>v&1)o.reverse();for(let a=0;a<4;a++){next[o[a]]=o[(a+1)%4];all.push(o[a]);}
 }
 for(let f=0;f<z.physicalCycles.length;f++){
  let c=z.physicalCycles[f];for(let a=0;a<c.length;a++){if(phi[c[a]]!==undefined)throw Error('repeated dart');phi[c[a]]=c[(a+1)%c.length];face[c[a]]=f;}
 }
 for(let p of all)A[p]=next[phi[p]];
 for(let p of all)if(A[A[p]]!==p||p===A[p]||S(p)!==S(A[p]))throw Error('actual alpha');
 let level=z.physicalCycles.map(c=>{let L=c.map(p=>S(A[p])+S(phi[p]));if(L.some(x=>x!==L[0]))throw Error('mixed occ');return L[0]});
 let marks=[],tri=[],used=new Set(),edge=new Set(),squares=[];
 for(let f=0;f<level.length;f++){
  let c=z.physicalCycles[f];
  if(level[f]===2&&c.length===1){
   let d=c[0],v=V(d),h=A[d],g=face[h],q=z.physicalCycles[g];
   if(I(d)!==0||V(h)!==v||I(h)!==0||level[g]!==1||q.length!==4)throw Error('mark-adjacency');
   let T=q.filter(p=>p!==h),vs=T.map(p=>[V(p),I(p)]),B=T.map(H);
   if(T.length!==3||new Set(vs.map(x=>x.join(','))).size!==3||vs.filter(x=>x[0]===v&&x[1]===0).length!==1||vs.filter(x=>x[0]!==v&&x[1]>0&&Math.floor(x[0]/2)!==Math.floor(v/2)).length!==2)throw Error('triangle vertices');
   if(T.filter(p=>S(p)===1&&K(p)===0).length!==1||T.filter(p=>S(p)===0).length!==2)throw Error('triangle edge types');
   for(let p of T){let vs=3*V(p)+I(p),ed=Math.min(p,A[p]);if(used.has(vs)||edge.has(ed))throw Error('triangles overlap');used.add(vs);edge.add(ed);}
   marks.push(v);tri.push({v,f,g,mono:d,loopMate:h,boundary:T,projected:B,vertices:vs});
  }
  if(level[f]===1)squares.push(f);
 }
 if(tri.length!==4||used.size!==12||squares.length!==6)throw Error('marked roster');
 let remain=squares.filter(g=>!tri.some(t=>t.g===g));
 for(let f of remain){let c=z.physicalCycles[f];if(c.length!==4||c.filter(p=>S(p)===1&&K(p)>0&&I(p)>0&&I(A[p])>0&&V(p)===V(A[p])).length!==2)throw Error('remaining mixed squares');}
 let h0xx=all.filter(p=>S(p)===0&&p<A[p]&&I(p)===0&&I(A[p])===0);if(h0xx.length)throw Error('selected h0 x-x');
 // Actual projection pairing from physical involution; on every lower half-ray both selected antecedent mates project to same lower mate.
 let lower={};for(let p of all){let h=H(p),k=H(A[p]);if(lower[h]!==undefined&&lower[h]!==k)throw Error('projection edge mismatch');lower[h]=k;}
 let u=[0,1,2,3].map(v=>lower[6*v]);if(u.some((h,v)=>h%6!==0||Math.floor(h/6/2)===Math.floor(v/2)))throw Error('x-negative matching');
 let E=[...Object.keys(lower).map(Number).filter(h=>!(h&1)&&h<lower[h]&&h%6!==0)];
 let pairs=E.map(h=>[Math.floor(h/6),Math.floor(lower[h]/6)].sort((a,b)=>a-b).join(',')).sort();
 if(pairs.join(';')!=='0,2;0,3;1,2;1,3')throw Error('lower four-cycle');
 // Pair each U's two triangles by common opposite connector edge, and test common full quadrilateral rim.
 let rims=[];
 for(let level=0;level<2;level++){
  let T=tri.filter(t=>Math.floor(t.v/2)===level);
  let connector=T.map(t=>{let h=t.projected.find(h=>h&1);return Math.min(h,lower[h])});if(connector[0]!==connector[1]||connector[0]!==6*(2*(1-level))+1)throw Error('opposite connector');
  rims.push(T.flatMap(t=>t.projected.filter(h=>!(h&1)).map(h=>Math.min(h,lower[h]))).sort((a,b)=>a-b));
 }
 if(rims[0].join(',')!==rims[1].join(',')||rims[0].join(',')!==E.sort((a,b)=>a-b).join(','))throw Error('rim');
 // For reverse pair of triangles, physical endpoints over each opposite vertex must be the distinct moving sheets.
 for(let i=0;i<2;i++)for(let w=2*(1-i);w<2*(1-i)+2;w++){
  let U=tri.filter(t=>Math.floor(t.v/2)===i).map(t=>t.vertices.find(x=>x[0]===w)?.[1]).sort((a,b)=>a-b);
  if(U.join(',')!=='1,2')throw Error('transposition-distinct sheet witness');
 }
 out.push({key:[z.part[1],z.match,z.eps],tri:tri.sort((a,b)=>a.v-b.v),remaining:remain,lowerRim:rims[0],unusedX:u});
}
return out;