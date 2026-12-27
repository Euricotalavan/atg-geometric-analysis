// R652 disconnected t4 2+2 target support. Necessary labeled fragment census.
// P group uses local targets A,B; E group C,D. Each has all six unordered visits,
// significant physical source endpoint roles, and its own local relabeling.
// No realization inferred.
const shapes=[[2,4],[2,2,2],[4,2],[6]],pairs=[[0,1],[0,2],[1,2]];
const basis=[[1,0,0],[0,1,0],[0,0,1]],cp=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const seqs=[];function perm(a,mask){if(a.length===6){if(a[0]===0&&a.find(x=>x>=3)===3)seqs.push(a.slice());return}for(let i=0;i<6;i++)if(!(mask>>i&1))perm(a.concat(i),mask|1<<i)}perm([],0);
function alt(seq,shape){let at=0;for(let l of shape){for(let j=1;j<l;j++)if(Math.floor(seq[at+j-1]/3)===Math.floor(seq[at+j]/3))return false;at+=l}return true}
function frag(p,g,shape,seq,mask,ds){
 let dv=[],out=[],tr=[],rots=[],ends=[],vv=Array.from({length:6},()=>[]);
 function add(v,w){let d=dv.length;dv.push(v,w);return [d,d+1]}
 let off=0,base=6*g,rem=[1,2,3].filter(j=>j!==p);
 for(let ci=0;ci<shape.length;ci++){
   let l=shape[ci],vis=seq.slice(off,off+l);off+=l;let closed=ci>0,sgn=ci===0&&g===0?-1:1,signs=[];
   for(let j=0;j<l;j++){let q=vis[j],ab=pairs[q%3].slice();if(mask>>q&1)ab.reverse();signs.push(sgn*dot(cp(basis[ab[0]],basis[ab[1]]),basis[3-ab[0]-ab[1]])*(ds>>(q/3|0)&1?-1:1));}
   for(let role=0;role<2;role++){
     let vs=[],ins=[],outs=[];
     if(!closed)vs.push(g===0?(role===0?12:16):(role===0?12+rem[0]:16+rem[0]));
     for(let j=0;j<l;j++){
       let q=vis[j],ab=pairs[q%3].slice();if(mask>>q&1)ab.reverse();vs.push(base+3*Math.floor(q/3)+ab[role]);
     }
     if(!closed)vs.push(g===0?(role===0?12+p:16+p):(role===0?16+rem[1]:12+rem[1]));
     for(let j=0;j<vs.length-(closed?0:1);j++){let [a,b]=add(vs[j],vs[(j+1)%vs.length]);outs[j]=a;ins[(j+1)%vs.length]=b;}
     if(!closed){ends[vs[0]]=outs[0];ends[vs.at(-1)]=ins[vs.length-1]}
     for(let j=0;j<l;j++){
       let q=vis[j],ab=pairs[q%3].slice();if(mask>>q&1)ab.reverse();let k=j+(closed?0:1);
       vv[vs[k]-base].push({o:outs[k],i:ins[k],u:cp(basis[ab[0]],basis[ab[1]]).map(y=>sgn*y)});
     }
     tr.push({g,ci,role,closed,vs,ds:outs,signs});
   }
 }
 for(let i=0;i<6;i++){
   let x=vv[i];if(x.length!==2)throw Error('literal two pair turns');let [a,b]=x,s=dot(cp(a.u,b.u),basis[i%3])*(ds>>(i/3|0)&1?-1:1);
   if(Math.abs(s)!==1)throw Error('literal transverse determinant');
   rots[base+i]=s>0?[a.o,b.o,a.i,b.i]:[a.o,b.i,a.i,b.o];
 }
 return {p,g,shape,seq,mask,det:ds,dv,tr,rots,ends}
}
function join(fs){
 let dv=[],tr=[],rots=[],ends=[],bo=[],bi=[];
 for(let f of fs){
   let off=dv.length;dv.push(...f.dv);tr.push(...f.tr.map(t=>({...t,ds:t.ds.map(d=>d+off)})));
   for(let v=0;v<f.rots.length;v++)if(f.rots[v]){if(rots[v])throw Error('overlap triple');rots[v]=f.rots[v].map(d=>d+off)}
   for(let v=0;v<f.ends.length;v++)if(f.ends[v]!==undefined){if(ends[v]!==undefined)throw Error('overlap contact');ends[v]=f.ends[v]+off}
 }
 for(let j=0;j<4;j++){let d=dv.length;dv.push(12+j,12+(j+1)%4);bo[j]=d;bi[(j+1)%4]=d+1;}
 for(let j=0;j<4;j++){rots[12+j]=ends[12+j]!==undefined?[bo[j],ends[12+j],bi[j]]:[bo[j],bi[j]];if(ends[16+j]!==undefined)rots[16+j]=[ends[16+j]]}
 let nx=[];for(let r of rots)if(r)for(let k=0;k<r.length;k++)nx[r[k]]=r[(k+1)%r.length];
 let adj=Array.from({length:20},()=>[]);
 for(let d=0;d<dv.length;d+=2){adj[dv[d]].push(dv[d+1]);adj[dv[d+1]].push(dv[d])}
 let vc=Array(20).fill(-1),N=0;
 for(let v of [12,...Array.from({length:20},(_,i)=>i)])if(rots[v]&&vc[v]<0){let q=[v];vc[v]=N;for(let i=0;i<q.length;i++)for(let w of adj[q[i]])if(vc[w]<0){vc[w]=N;q.push(w)}N++}
 let chi=Array(N).fill(0);for(let c of vc)if(c>=0)chi[c]++;for(let d=0;d<dv.length;d+=2)chi[vc[dv[d]]]--;
 let faces=[],fo=[],cf=Array.from({length:N},()=>[]),fc=[],seen=new Set();
 for(let d=0;d<dv.length;d++)if(!seen.has(d)){let f=[],j=d,i=faces.length,c=vc[dv[d]];do{if(seen.has(j)||vc[dv[j]]!==c)throw Error('face');seen.add(j);fo[j]=i;f.push(j);j=nx[j^1]}while(j!==d);faces.push(f);cf[c].push(i);fc[i]=c;chi[c]++}
 let fOut=faces.findIndex(f=>f.includes(bo[0]));if(!faces[fOut]||faces[fOut].length!==4||!bo.every(d=>faces[fOut].includes(d))||fc[fOut]!==0)throw Error('true outer face');
 let planar=chi.every(x=>x===2),vFace=rots.map(r=>r?fo[r[0]]:null);
 return {dv,tr,rots,bo,bi,N,vc,faces,fo,cf,fc,fOut,vFace,chi,planar}
}
function pureOK(z,p){
 if(z.N>2)return false;
 for(let j=0;j<4;j++)if(z.vc[16+j]>=0&&j!==0&&j!==p&&z.vc[16+j]!==0)return false;
 if(z.N===2){if(z.vc[16]!==1||z.vc[16+p]!==1)return false}
 return true;
}
function physicalDigons(z){
 const tag=[],ret=Array.from({length:z.N},()=>[]);
 for(let i=0;i<z.tr.length;i+=2){let a=z.tr[i],b=z.tr[i+1];if(a.g!==b.g||a.ci!==b.ci||a.ds.length!==b.ds.length)throw Error('true ordered pair');for(let j=0;j<a.ds.length;j++)tag[a.ds[j]>>1]=tag[b.ds[j]>>1]=a.g+':'+a.ci+':'+j}
 for(let f=0;f<z.faces.length;f++){
   let w=z.faces[f];if(w.length!==2||(w[0]>>1)===(w[1]>>1))continue;let [a,b]=w.map(d=>z.dv[d]);if(a>=12||b>=12||a===b||Math.floor(a/3)===Math.floor(b/3))continue;
   if(z.dv[w[0]^1]!==b||z.dv[w[1]^1]!==a||tag[w[0]>>1]===undefined||tag[w[0]>>1]===tag[w[1]>>1])throw Error('not true distinct digon');
   if([0,1,2,3].some(j=>z.vFace[16+j]===f)||f===z.fOut)throw Error('root or singleton digon');
   ret[z.fc[f]].push(f)
 }
 return ret;
}
function getFragments(p,g){
 let rows=[],stats=[],roster=[];
 for(let s=0;s<shapes.length;s++){
   let shape=shapes[s],count={shape,total:0,alternating:0,planar:0,pressure:0,nonrootSpecial:0,rootDigons:{}};
   for(let seq of seqs){let a=alt(seq,shape);for(let mask=0;mask<64;mask++){if(mask&9)continue;for(let ds=0;ds<4;ds++){
     count.total++;if(!a)continue;count.alternating++;
     let f=frag(p,g,shape,seq,mask,ds),z=join([f]);if(!z.planar)continue;count.planar++;
     if(!pureOK(z,p))continue;count.pressure++;
     if(z.N===2)count.nonrootSpecial++;
     let dg=physicalDigons(z);count.rootDigons[dg[0].length]=(count.rootDigons[dg[0].length]||0)+1;
     let tag=[];for(let t of f.tr)for(let j=0;j<t.ds.length;j++)tag[t.ds[j]>>1]=t.ci+':'+j;
     function faceRecord(i){return {face:i,darts:z.faces[i],vertices:z.faces[i].map(d=>z.dv[d]),segments:z.faces[i].map(d=>tag[d>>1]).sort()}}
     let rec={p,g,shape,seq,mask,ds,N:z.N,tracks:f.tr.map(t=>t.vs),rootDigons:dg[0].map(faceRecord),specialDigons:(dg[1]||[]).map(faceRecord)};
     rows.push({s,f,z,dg,rec});roster.push(rec);
   }}}
   stats.push(count);
 }
 return {rows,stats,roster}
}
function cyclic(a,b){return a.length===b.length&&a.some((_,k)=>a.every((x,j)=>x===b[(j+k)%b.length]))}
let all=[],r=[],nProducts=0,nPlacements=0,nSurvivors=0;
for(let p of [1,3]){
 let P=getFragments(p,0),E=getFragments(p,1);
 for(let x of P.roster)r.push(x);for(let x of E.roster)r.push(x);
 let sums={p,localP:P.stats,localE:E.stats,products:0,planar:0,pressure:0,placements:0,noDigon:0,minPersistentPRootDigons:Infinity,byShape:{}};
 for(let a of P.rows)for(let b of E.rows){
   let key=a.s+':'+b.s,st=sums.byShape[key]??={products:0,planar:0,pressure:0,placements:0,noDigon:0,minPersistentPRootDigons:Infinity};
   sums.products++;st.products++;
   let z=join([a.f,b.f]);if(!z.planar)continue;sums.planar++;st.planar++;
   if(!pureOK(z,p)||z.N!==a.z.N+b.z.N-1)throw Error('local component pressure must survive genuine glue');sums.pressure++;st.pressure++;
   let dg=physicalDigons(z),persistent=[];
   // The P fragment was inserted first, hence its actual track darts retain
   // their indices. Each pure P-root digon is at triple vertices, not at the
   // common outer cycle. Its genuine cyclic face walk must persist verbatim.
   for(let k of a.dg[0]){
     let face=a.z.faces[k];
     let match=dg[0].filter(f=>cyclic(face,z.faces[f]));
     if(match.length!==1||z.fOut===match[0])throw Error('wrong P pure-digon continuation after glue');
     persistent.push(match[0])
   }
   if(new Set(persistent).size!==persistent.length)throw Error('P faces merged');
   sums.minPersistentPRootDigons=Math.min(sums.minPersistentPRootDigons,persistent.length);
   st.minPersistentPRootDigons=Math.min(st.minPersistentPRootDigons,persistent.length);
   function test(outer,parentFace){
     sums.placements++;st.placements++;
     let bad=dg.some((ff,c)=>ff.some(f=>f!==outer[c]&&!(c===0&&f===parentFace)));
     // At most one child can occupy one of the persistent true P-root faces.
     let genuine=persistent.filter(f=>f!==parentFace);
     if(!genuine.length)throw Error('P local root face certificate insufficient');
     if(!bad){sums.noDigon++;st.noDigon++;throw Error('contradiction with persistent P-root face')}
   }
   if(z.N===1)test([z.fOut],null);
   else for(let ext of z.cf[1])for(let face of z.cf[0])if(face!==z.fOut)test([z.fOut,ext],face);
 }
 all.push(sums);nProducts+=sums.products;nPlacements+=sums.placements;nSurvivors+=sums.noDigon;
}
for(let x of r)console.log(JSON.stringify(x));
console.log(JSON.stringify({all,localRoster:r.length,nProducts,nPlacements,nSurvivors}));
