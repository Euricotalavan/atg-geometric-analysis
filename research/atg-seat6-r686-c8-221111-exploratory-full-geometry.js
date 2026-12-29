// R686 exploratory C8 221111 marked geometry domain. Actual constraints only.
function geom(){
 let pairs=[];for(let k of [2,4])for(let i=1;i<8;i++)for(let j=i+1;j<8;j++)if(i!==k&&j!==k&&(i-j)%2===0)pairs.push([[0,k],[i,j]]);
 function build(P,z){
  let V=[Array(8),Array(8)],at=Array.from({length:14},()=>[]),origin=Array(32),succ=Array(32);
  for(let d=0;d<2;d++)for(let t=0;t<2;t++){let i=P[d][t];V[d][i]=d;V[1-d][i]=2+2*d+t;}
  let R=Array.from({length:8},(_,i)=>i).filter(i=>!P[0].includes(i)&&!P[1].includes(i));for(let k=0;k<4;k++)for(let r=0;r<2;r++)V[r][R[k]]=6+2*k+r;
  for(let r=0;r<2;r++)for(let i=0;i<8;i++){let o=2*(8*r+i),a=2*(8*r+(i+7)%8)+1,v=V[r][i];at[v].push([o,a]);origin[o]=origin[a]=v;}
  for(let v=0;v<14;v++){let R=at[v][0];if(v<2){let[a,b]=at[v];R=z>>v&1?[a[0],b[1],a[1],b[0]]:[a[0],b[0],a[1],b[1]];}for(let i=0;i<R.length;i++)succ[R[i]^1]=R[(i+1)%R.length];}
  let f=Array(32).fill(-1),faces=[[],[]];for(let d=0;d<32;d++)if(f[d]<0){let r=d>>4,e=d,w=[];do{if(f[e]>=0)throw Error("orbit");f[e]=faces[r].length;w.push(e);e=succ[e];}while(e!==d);faces[r].push(w);}
  if(faces.some(w=>w.length!==3))return null;let q=faces.map(w=>w.map(a=>a.filter(e=>origin[e]<2).length)),adj=Array.from({length:6},(_,d)=>[at[2+2*d][0].map(e=>f[e]),at[3+2*d][0].map(e=>f[e])]);
  return {f,q,adj,R};
 }
 function wind(C,r,e,sel){let w=Array(C.q[r].length).fill(null);w[e]=0;let more=true;while(more){more=false;for(let i=0;i<8;i++){let a=C.f[2*(r*8+i)],b=C.f[2*(r*8+i)+1],d=sel(i)?1:0;if(w[a]!==null&&w[b]!==null){if(w[a]-w[b]!==d)throw Error("wind");}else if(w[a]!==null){w[b]=w[a]-d;more=true;}else if(w[b]!==null){w[a]=w[b]+d;more=true;}}}if(w.includes(null))throw Error("dual");return w;}
 function setup(C,e,outer,container){let R=[[...e]],near=[e[1],e[0]];if(outer>=0)near[1-outer]=container;for(let r=0;r<2;r++)for(let f=0;f<3;f++)if(f!==e[r]){let p=[...e];p[r]=f;if(outer===1-r)p[1-r]=container;R.push(p);}if(R.length!==5)throw Error("regions");let map=new Map(R.map((p,i)=>[p.join(","),i]));if(map.size!==5)throw Error("dup");const loc=(r,a)=>{let p=[...e];p[r]=a;p[1-r]=near[r];let i=map.get(p.join(","));if(i===undefined)throw Error("map");return i;};return{R,Aor:C.adj.map((w,d)=>w.map((u,i)=>u.map(a=>loc(d<2?1-d:i,a)))),CE:Array.from({length:2},(_,r)=>Array.from({length:8},(_,i)=>[loc(r,C.f[2*(r*8+i)]),loc(r,C.f[2*(r*8+i)+1])]))};}
 function ports(P,r,f,C){let [a,b]=P[r],out=null;for(let [i,j]of [[a,b],[b,a+8]]){let d=2*(r*8+i%8);if(C.f[d]!==f&&C.f[d+1]!==f)continue;let sg=C.f[d]===f?-1:1;
  for(let k=i;k<j;k++)if(C.f[2*(r*8+k%8)+(sg===1?1:0)]!==f)throw Error("lobe side");let list=[];
  for(let k=i+1;k<j;k++){let t=k%8;if(P[1-r].includes(t))list.push(2*(1-r)+P[1-r].indexOf(t));else if(C.R.includes(t))list.push(2*(2+C.R.indexOf(t))+r);else throw Error("port");}if(out)throw Error("two lobes");out={ports:list,sg};}
  if(!out||out.ports.length%2!==1)throw Error("monogon");return out;}
 let count=[0,0,0,0],records=[];
 for(let P of pairs)for(let z=0;z<4;z++){count[0]++;let C=build(P,z);if(!C)continue;count[1]++;
  for(let e0=0;e0<3;e0++)for(let e1=0;e1<3;e1++){let e=[e0,e1],W=e.map((x,r)=>wind(C,r,x,()=>true)),L=P.map(([a,b],d)=>wind(C,d,e[d],i=>a<=i&&i<b));
   let nests=[[-1,-1]];for(let r=0;r<2;r++)for(let f=0;f<3;f++)if(f!==e[r])nests.push([r,f]);
   for(let [outer,container]of nests){let G=setup(C,e,outer,container),good=0;
    for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++){let t=[a,b,c,d],J=C.q.map(x=>x.map(()=>0));for(let x of t)for(let r=0;r<2;r++)J[r][G.R[x][r]]++;
     let ok=true;for(let r=0;r<2;r++){let X=0;for(let f=0;f<3;f++)if(f!==e[r]){let x=C.q[r][f]+3*J[r][f]-4;if(x<0||x%2)ok=false;X+=x;}if(X>6)ok=false;}if(!ok)continue;
     if(L.some((w,d)=>t.reduce((s,x)=>s+w[G.R[x][d]],0)%2===0))continue;
     if(![0,1].some(n=>Math.abs(t.reduce((s,x,i)=>s+(i===n?-1:1)*W[0][G.R[x][0]],0))===Math.abs(t.reduce((s,x,i)=>s+(i===n?-1:1)*W[1][G.R[x][1]],0))))continue;
     good++;count[3]++;let eq=[],fixed=[],grids=[];
     for(let r=0;r<2;r++)for(let f=0;f<3;f++)if(f!==e[r]&&C.q[r][f]===1&&J[r][f]===1){let ids=G.R.map((p,i)=>p[r]===f?i:-1).filter(i=>i>=0);if(ids.length!==1)throw Error("nested one tip");let reg=ids[0],v=ports(P,r,f,C),p=v.ports,m=(p.length-1)/2,k=t.indexOf(reg),label=k<2?1:k,term=[p[m],label],proper=[];fixed.push(term);for(let i=0;i<m;i++){let q=[p[i],p[p.length-1-i]].sort((a,b)=>a-b);eq.push(q);proper.push(q[0]);}grids.push({reg,term,proper,ports:p,sg:v.sg});}
     eq.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);fixed.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
     records.push({P,z,e,outer,container,t,CE:G.CE,Aor:G.Aor,A:G.Aor.map(w=>w.map(a=>a.slice().sort((u,v)=>u-v))),eq,fixed,grids});
    }if(good)count[2]++;
   }
  }
 }return{count,records};
}
