// R652 actual four-triple nonroot two-vertex theta necessary census.
// A,B fixed by preserved singleton visit A0,B0,A0,B0; preserve root member
// A1,B1,A2,B2 by actual independent local labeling. C,D normalized by first
// residual target and first ordered pair. No arbitrary realization asserted.
const pairs=[[0,1],[0,2],[1,2]],I=[0,1,2],S=[1,0,2],basis=[[1,0,0],[0,1,0],[0,0,1]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const rv=[2,5,6,7,8,9,10,11],seqs=[];function perm(a,k){if(a.length===rv.length){let c=a.find(q=>q>=6),d=a.find(q=>q>=9);if(c===6&&d===9)seqs.push(a.slice());return}for(let j=0;j<rv.length;j++)if(!(k>>j&1))perm(a.concat(rv[j]),k|1<<j)}perm([],0);
function cp(n){if(!n)return [[]];let r=[];for(let l=2;l<=n;l+=2)for(let a of cp(n-l))r.push([l,...a]);return r}
const masks=[];for(let k=0;k<64;k++)masks.push(27|[2,5,7,8,10,11].reduce((s,x,j)=>s|(k>>j&1?1<<x:0),0));
function valid(seq,lens){let at=0,used=0,part=[0,0,2,3];
 for(let i=0;i<lens.length;i++){let l=lens[i],qs=seq.slice(at,at+l).map(x=>x/3|0),par=Array(4).fill(-1),mask=0;at+=l;
  for(let j=0;j<l;j++){let q=qs[j];if(par[q]!==-1&&par[q]!==j%2)return false;par[q]=j%2;mask|=1<<q;}
  if(i>0&&l===2){if(used&mask)return false;used|=mask}
  if(qs.length){let k=part[qs[0]];for(let x of qs){let o=part[x];for(let j=0;j<4;j++)if(part[j]===o)part[j]=k}}
 }
 return part.every(x=>x===part[0])
}
function physical(p,lens,res,mask){
 let seq=[0,3,1,4,...res],dv=[],tr=[],inc=Array.from({length:12},()=>[]),ends=[],bo=[],bi=[],at=0,rem=[1,2,3].filter(j=>j!==p),seg=[];
 function edge(a,b,id){let d=dv.length;dv.push(a,b);seg.push(id);return [d,d+1]}
 for(let ci=0;ci<lens.length;ci++){
   let l=lens[ci],qs=seq.slice(at,at+l);at+=l;let closed=ci>=2,sgn=ci===0?-1:1,ord=qs.map(q=>{let pair=pairs[q%3].slice();if(mask>>q&1)pair.reverse();return pair;});
   for(let role=0;role<2;role++){
     let vs=[],ins=[],outs=[];
     if(!closed)vs.push(ci===0?(role===0?12:16):(role===0?12+rem[0]:16+rem[0]));
     for(let j=0;j<l;j++)vs.push(3*Math.floor(qs[j]/3)+ord[j][role]);
     if(!closed)vs.push(ci===0?(role===0?12+p:16+p):(role===0?16+rem[1]:12+rem[1]));
     for(let j=0;j<vs.length-(closed?0:1);j++){let [u,v]=edge(vs[j],vs[(j+1)%vs.length],ci+':'+j);outs[j]=u;ins[(j+1)%vs.length]=v;}
     if(!closed){ends[vs[0]]=outs[0];ends[vs.at(-1)]=ins[vs.length-1]}
     for(let j=0;j<l;j++){let k=j+(closed?0:1),[a,b]=ord[j];inc[vs[k]].push({out:outs[k],in:ins[k],tan:cross(basis[a],basis[b]).map(x=>sgn*x)})}
     tr.push({ci,role,closed,vs,ds:outs,qs,ord,sgn})
   }
 }
 if(at!==12||inc.some(x=>x.length!==2))throw Error('true physical vertex incidence');
 for(let j=0;j<4;j++){let [a,b]=edge(12+j,12+(j+1)%4,'outer');bo[j]=a;bi[(j+1)%4]=b}
 let adj=Array.from({length:20},()=>[]);for(let d=0;d<dv.length;d+=2){adj[dv[d]].push(dv[d+1]);adj[dv[d+1]].push(dv[d])}
 let vc=Array(20).fill(-1),N=0;for(let v of [12,...Array.from({length:20},(_,i)=>i)])if(vc[v]<0){let q=[v];vc[v]=N;for(let j=0;j<q.length;j++)for(let w of adj[q[j]])if(vc[w]<0){vc[w]=N;q.push(w)}N++}
 if(N!==2||vc.some((c,v)=>(c===1)!==[0,3,16,16+p].includes(v)))return null;
 let rots=[];
 for(let j=0;j<4;j++){rots[12+j]=[bo[j],ends[12+j],bi[j]];rots[16+j]=[ends[16+j]]}
 let chi=[0,0];for(let c of vc)chi[c]++;for(let d=0;d<dv.length;d+=2)chi[vc[dv[d]]]--;
 let orient=inc.map((z,i)=>dot(cross(z[0].tan,z[1].tan),basis[i%3]));
 if(orient.some(s=>Math.abs(s)!==1))throw Error('true crossing determinant sign');
 return {p,lens,res,mask,dv,tr,inc,ends,bo,bi,seg,vc,baseChi:chi,orient,rots}
}
function geom(z,ds){
 let rots=z.rots.slice(),{dv,vc,inc,bo}=z;
 for(let i=0;i<12;i++){let [a,b]=inc[i],s=z.orient[i]*(ds>>(i/3|0)&1?-1:1);rots[i]=s>0?[a.out,b.out,a.in,b.in]:[a.out,b.in,a.in,b.out]}
 let nx=[];for(let r of rots)for(let j=0;j<r.length;j++)nx[r[j]]=r[(j+1)%r.length];
 let faces=[],fo=[],cf=[[],[]],fc=[],seen=Array(dv.length).fill(false),chi=z.baseChi.slice();
 for(let d=0;d<dv.length;d++)if(!seen[d]){let f=[],j=d,c=vc[dv[d]],i=faces.length;do{if(seen[j]||vc[dv[j]]!==c)throw Error('face walk');seen[j]=true;fo[j]=i;f.push(j);j=nx[j^1]}while(j!==d);faces.push(f);cf[c].push(i);fc[i]=c;chi[c]++}
 if(chi.some(x=>x!==2))return null;
 let fOut=fo[bo[0]];if(faces[fOut].length!==4||bo.some(d=>fo[d]!==fOut)||fc[fOut]!==0)throw Error('outer cap');
 let dspecial=cf[1].filter(f=>faces[f].length===2);
 if(dspecial.length!==1||cf[1].some(f=>faces[f].length!==2&&faces[f].length!==4))throw Error('actual theta face roster');
 let dg=[];
 for(let f of cf[0]){
   let w=faces[f];if(w.length!==2||(w[0]>>1)===(w[1]>>1))continue;let [a,b]=w.map(d=>dv[d]);
   if(a>=12||b>=12||a===b||Math.floor(a/3)===Math.floor(b/3))continue;
   let [t,u]=w.map(d=>z.seg[d>>1]);if(t===u||t==='outer'||u==='outer'||dv[w[0]^1]!==b||dv[w[1]^1]!==a)throw Error('actual terminal digon');
   dg.push(f)
 }
 return {...z,ds,rots,faces,fo,cf,fc,fOut,exterior:dspecial[0],digons:dg,vFace:rots.map(r=>fo[r[0]])}
}
// Two-vertex prescribed singleton theta: directed path J0,A,B,A,B,Jp.
// In this actual labeling the two normalized ordered pair directions are
// the same at A and B; opposite actual determinant signs give the planar
// theta. Explicitly recompute all four actual face rosters, no presumed sign.
function thetaTable(){
 let rows=[];
 for(let s=0;s<4;s++){
   let A=s&1?[2,5,1,6]:[2,6,1,5],B=s&2?[4,7,3,8]:[4,8,3,7],rot=[A,B,[0],[9]],nx=[],seen=new Set(),faces=[];
   for(let r of rot)for(let k=0;k<r.length;k++)nx[r[k]]=r[(k+1)%r.length];
   for(let d=0;d<10;d++)if(!seen.has(d)){let j=d,f=[];do{seen.add(j);f.push(j);j=nx[j^1]}while(j!==d);faces.push(f)}
   rows.push({s,faces,planar:4-5+faces.length===2});
 }
 return rows
}
const theta=thetaTable(),allowed=theta.filter(x=>x.planar).map(x=>x.s);
if(JSON.stringify(allowed)!=='[1,2]')throw Error('actual theta determinant roster');
let all=[],records=[],thetaAB=allowed;
for(let p of [1,3]){
 if(ONLY!==null&&ONLY!==p)continue;
 for(let e=0;e<=8;e+=2)for(let cl of cp(8-e)){
   if(cl.filter(x=>x===2).length>2)continue;
   let lens=[4,e,...cl],sum={p,lens,validSequences:0,physicalLabels:0,componentPass:0,determinants:0,planar:0,rootDigonShapes:{},placements:0,noDigon:0};
   for(let seq of seqs){if(!valid(seq,[e,...cl]))continue;sum.validSequences++;
     for(let mask of masks){sum.physicalLabels++;let z=physical(p,lens,seq,mask);if(!z)continue;sum.componentPass++;
       for(let ds=0;ds<16;ds++){if(!thetaAB.includes(ds&3))continue;sum.determinants++;let g=geom(z,ds);if(!g)continue;sum.planar++;sum.rootDigonShapes[g.digons.length]=(sum.rootDigonShapes[g.digons.length]||0)+1;
         sum.placements+=g.cf[0].length-1;
         let survivors=g.cf[0].filter(f=>f!==g.fOut&&!g.digons.some(d=>d!==f));sum.noDigon+=survivors.length;
         let rec={p,lens,seq,mask,ds,tracks:g.tr.map(t=>t.vs),rootFaces:g.cf[0],rootExterior:g.fOut,specialFaces:g.cf[1],specialExterior:g.exterior,digons:g.digons.map(f=>({face:f,darts:g.faces[f],vertices:g.faces[f].map(d=>g.dv[d]),segments:g.faces[f].map(d=>g.seg[d>>1]).sort()})),survivors};
         if(DETAIL)records.push(rec);
       }
     }
   }
   all.push(sum)
 }
}
for(let x of records)console.log(JSON.stringify(x));
console.log(JSON.stringify({theta,all,records:DETAIL?records.length:all.reduce((s,x)=>s+x.planar,0),stats:all.reduce((a,s)=>{for(let k of ['validSequences','physicalLabels','componentPass','determinants','planar','placements','noDigon'])a[k]=(a[k]||0)+s[k];return a},{})}));
