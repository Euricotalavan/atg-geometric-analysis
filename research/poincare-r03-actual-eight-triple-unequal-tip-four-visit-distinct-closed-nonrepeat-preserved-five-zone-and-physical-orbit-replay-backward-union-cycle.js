// R677 C4 unequal-tip 5-zone necessary regional trace, no physical sufficiency.
const XP=0,XE=1,AP=2,AE=3,I=4;
const edge={OP:[XP,AP],OE:[XE,AE],IN:[AE,I],RI:[AP,AE],RX:[XP,XE]};
const typ=(a,b)=>5*Math.min(a,b)+Math.max(a,b);
const tri=new Set;for(let a=0;a<5;a++)for(let b=a;b<5;b++)for(let c=b;c<5;c++)tri.add([typ(a,b),typ(a,c),typ(b,c)].sort((x,y)=>x-y).join(','));
function profiles(){let res=[];for(let [L,u,v,mode] of [[6,0,5,0],[5,0,4,1],[6,0,4,2],[6,1,5,2]]){let ds=[];for(let i=0;i<L;i++)if(i!==u&&i!==v)ds.push({name:'D'+i,p:i%2,act:[i>u&&i<v?'RI':'RX','SEC']});
 for(let fc=0;fc<(L===5?2:1);fc++)for(let xi=0;xi<2;xi++){let ls=[{name:'A'+u,p:u%2,act:['IN']},{name:'A'+v,p:v%2,act:['IN']}];
  if(mode===0)ls.push({name:'B0',p:0,act:['OP','IN']},{name:'B1',p:1,act:['OP','IN']});
  else ls.push({name:'BP',p:1-u%2,act:['OP','IN']},{name:'BE',p:1-u%2,act:['OE','IN']});
  ls.push(...ds);if(L===5)ls.push({name:'F',p:fc,act:['F','F','F']});
  ls=ls.map(x=>({...x,p:x.p^xi}));let n=ls.reduce((s,x)=>s+x.act.length,0);if(ls.filter(x=>!x.p).reduce((s,x)=>s+x.act.length,0)!==Math.ceil(n/2))continue;
  for(let start=0;start<2;start++)for(let ret=0;ret<2;ret++)res.push({L,u,v,mode,fc,xi,start,end:L%2?1-start:start,ret,ls,n});
 }
}return res}
function solve(P,limit=5000000){ let complete=[];
 let {ls,n,mode,ret,start,end}=P,m=ls.length,mask=new Uint8Array(m),shared=new Int8Array(m);shared.fill(-1);let f=[];let seen=new Map,states=0,hit=0,found=null,trace=[],abort=false;
 const maxIN=[ret===0?3:1,ret===1?3:1];
 function dfs(pos,z0,z1,o0,o1,i0,i1){
  if(pos===n){let ok=z0===start&&z1===I&&o0===1&&o1===1&&i0===maxIN[0]&&i1===maxIN[1]&&(f.length===0||tri.has(f.slice().sort((x,y)=>x-y).join(',')));if(ok){if(!found)found=trace.slice();complete.push(trace.slice().reverse());}return ok?1n:0n}
  let key=pos+'|'+[z0,z1,o0,o1,i0,i1].join('')+'|'+Array.from(mask).join('')+'|'+Array.from(shared).map(x=>x+1).join('')+'|'+f.slice().sort((x,y)=>x-y).join(',');
  if(seen.has(key)&&seen.get(key)===0n){hit++;return 0n}if(++states>limit){abort=true;return 0n}
  let s=0n,Z=[z0,z1],O=[o0,o1],J=[i0,i1];
  for(let k=m-1;k>=0&&!abort;k--){let q=ls[k];if(q.p!==(n-1-pos)%2)continue;
    for(let a=q.act.length-1;a>=0&&!abort;a--){if(mask[k]>>a&1)continue;if(q.act[a]==='F'&&a<2&&!(mask[k]>>(a+1)&1))continue;
      let t=q.act[a],old=shared[k],M=mask[k];mask[k]|=1<<a;
      let recurse=(nz0,nz1,no0,no1,ni0,ni1,label)=>{trace.push([q.name,t,label,nz0,nz1,z0,z1]);s+=dfs(pos+1,nz0,nz1,no0,no1,ni0,ni1);trace.pop()};
      if(t==='F'){f.push(typ(z0,z1));recurse(z0,z1,o0,o1,i0,i1,'f');f.pop()}
      else if(t==='SEC'){
       if(z0===AP||z1===AP){let w=z0===AP?z1:z0;if(old<0||old===w){shared[k]=w;recurse(z0,z1,o0,o1,i0,i1,'s')}}
      }else for(let r=0;r<2;r++){
       let tr=edge[t],u=Z[r],w=Z[1-r];if(!tr.includes(u))continue;if(q.name[0]==='A'&&w!==AP)continue;
       if(q.name[0]==='B'||q.name[0]==='D'){if(old>=0&&old!==w)continue;shared[k]=w}
       let o=O.slice(),j=J.slice(),z=Z.slice();
       if(t[0]==='O'){if(o[r]||mode!==0&&((t==='OP'&&r===ret)||(t==='OE'&&r!==ret)))continue;o[r]++}
       if(t==='IN'){if(j[r]>=maxIN[r])continue;j[r]++}
       z[r]=tr[1-tr.indexOf(u)];recurse(z[0],z[1],o[0],o[1],j[0],j[1],r)
      }
      mask[k]=M;shared[k]=old
    }
  }
  seen.set(key,s);return s
 }
 let count=dfs(0,I,end,0,0,0,0);return {count:String(count),states,hit,abort,found,complete}
}
// R677 unequal-tip mode L6 physical overinclusive complete local rotations.
const physical=(P,tr,stats)=>{
 const L=6,N=14,C=4,D=112,XP=0,XE=1,AP=2,AE=3,I=4,EXT=5;
 const sgn=(a,b)=>(a+1)%3===b?1:-1;
 let pw=['A0','D1','D2','D3','D4','A5'];
 let epos={};for(let j=0;j<N;j++){let [nm,act,r,z0,z1]=tr[j];(epos[nm]??=[]).push({j,act,r,z:[z0,z1]})}
 const localSpec=(cw,cOut)=>{
  let specs=[];
  for(let k=0;k<cw.length;k++){
   let nm=cw[k],t=epos[nm],co=[2,k,cOut,0,1]; // physical O=0,I=1; arrow follows ordered C role.
   let ce=[2,k,cOut?1:0,cOut?0:1]; // comp,position,role0 physical vertex,role1 vertex
   let occ=[ce];
   if(nm[0]==='A'){let i=pw.indexOf(nm),e=t[0];occ.push([0,i,0,2]);occ.push([1,e.j,e.r===0?1:2,e.r===0?2:1])}
   else {for(let e of t){let v=e.act==='OP'?0:1;occ.push([1,e.j,e.r===0?v:2,e.r===0?2:v])}}
   specs.push([occ]);
  }
  for(let i=1;i<=4;i++){let nm='D'+i,t=epos[nm],a=t.find(x=>x.act==='RI'),b=t.find(x=>x.act==='SEC');let opts=[];
   for(let r=0;r<2;r++)if(b.z[r]===AP&&b.z[1-r]===a.z[1-a.r]){
    opts.push([[0,i,0,1],[1,a.j,a.r===0?0:2,a.r===0?2:0],[1,b.j,r===0?1:2,r===0?2:1]])
   }if(!opts.length)return null;specs.push(opts);
  }return specs;
 };
 for(let cw of [['A0','A5','B0','B1'],['A0','B1','B0','A5']])for(let p of [1,3])for(let cOut of [0,1])for(let cInForward of [0,1]){
  stats.profiles++;
  let spec=localSpec(cw,cOut);if(!spec)continue;
  let ed=Array.from({length:6},()=>[]),inn=Array.from({length:6},()=>[]),out=Array.from({length:6},()=>[]),w=new Array(D).fill(1),rim=new Array(D).fill(0),tip=new Array(D).fill(0),zone=new Array(D).fill(-1),fixed=new Array(D).fill(-1),end=[],bo=[],bi=[],cnt=0;
  let rem=[1,2,3].filter(x=>x!==p),ends=[[0,p],[4,4+p],[rem[0],4+rem[1]],[4+rem[0],rem[1]]],lens=[L,L,N,N];
  for(let r=0;r<4;r++)for(let j=0;j<=lens[r];j++){let d=2*cnt++;ed[r][j]=d;if(j===0){let a=ends[r][0];end[a]=d;w[d]=tip[d]=+(a>=4)}else out[r][j-1]=d;
   if(j===lens[r]){let a=ends[r][1];end[a]=d+1;w[d+1]=tip[d+1]=+(a>=4)}else inn[r][j]=d+1;
   if(r===0){let inOuter=j>=1&&j<=5,pc=inOuter?AP:XP,ec=inOuter?AE:XE;zone[d]=p===1?ec:pc;zone[d+1]=p===1?pc:ec}
   else if(r===1)zone[d]=zone[d+1]=AP;
   else {let z=j===N?tr[N-1][5+(r-2)]:tr[j][3+(r-2)];zone[d]=zone[d+1]=z;}
  }
  for(let r=4;r<6;r++)for(let j=0;j<C;j++){
   // edge j between visit j-1 and j
   let d=2*cnt++;ed[r][j]=d;inn[r][j]=d+1;out[r][(j+C-1)%C]=d;
   let isOuter=r===4+cOut,ends=[cw[(j+3)%4],cw[j]],pc=!(ends[0][0]==='A'&&ends[1][0]==='A');
   let inside=isOuter?(pc?AP:AE):I, outside=isOuter?(pc?XP:XE):AE;
   zone[d]=cInForward?inside:outside;zone[d+1]=cInForward?outside:inside;
  }
  for(let j=0;j<4;j++){let d=2*cnt++;w[d]=w[d+1]=0;rim[d+1]=1;bo[j]=d;bi[(j+1)%4]=d+1;zone[d]=EXT;zone[d+1]=(j===(p===1?0:3))?XE:XP}
  if(2*cnt!==D)throw Error('D');
  for(let j=0;j<4;j++){fixed[bo[j]^1]=end[j];fixed[end[j]^1]=bi[j];fixed[bi[j]^1]=bo[j];fixed[end[j+4]^1]=end[j+4]}
  let ok=true;for(let d=0;d<D;d++)if(fixed[d]!==-1&&zone[d]!==zone[fixed[d]])ok=false;if(!ok){stats.fixFail++;continue}
  let choices=[];
  for(let opts of spec){let loc=[];
   for(let occ of opts){
    let V=[[],[],[]];for(let [c,i,a,b] of occ.slice().reverse()){a=2-a;b=2-b;let di=3-a-b,s=sgn(a,b)*(c===0?-1:1);for(let r=0;r<2;r++){let u=r?b:a,R=2*c+r;V[u].push([inn[R][i],out[R][i],di,s]);}}
    for(let det of [-1,1]){let links=[],good=true;
     for(let vv of V){if(vv.length!==2)throw Error('V');let [a,b]=vv,dir=sgn(a[2],b[2])*a[3]*b[3]*det,rr=[a[1],b[1],a[0],b[0]];if(dir<0)[rr[1],rr[3]]=[rr[3],rr[1]];
      for(let k=0;k<4;k++){let x=rr[k]^1,y=rr[(k+1)%4];if(zone[x]!==zone[y])good=false;links.push([x,y]);}}
     if(good)loc.push(links);
    }
   }if(!loc.length){ok=false;break}choices.push(loc);
  }
  if(!ok)continue;stats.localPass++;let succ=fixed.slice();
  function rec(i){if(i===choices.length){stats.full++;let parent=Array.from({length:D},(_,i)=>i),incoming=new Uint8Array(D);
    function root(x){while(parent[x]!==x)x=parent[x];return x}
    for(let d=0;d<D;d++){let e=succ[d];if(e<0||incoming[e]++)throw Error('not permutation');let x=root(d),y=root(e);if(x!==y)parent[x]=y;}
    let comps=new Map;for(let d=0;d<D;d++){let k=root(d),v=comps.get(k)||[0,0,0,0,zone[d]];v[0]++;v[1]+=w[d];v[2]+=rim[d];v[3]+=tip[d];if(v[4]!==zone[d])throw Error('zone');comps.set(k,v)}
    if(comps.size===26){stats.sphere++;let ex=0,good=true;for(let [len,m,r,t,z] of comps.values()){if(z===EXT){ex++;if(len!==4||m||r)good=false}else if(m<2||m%2||m===2&&(r<1||t))good=false}if(ex!==1)good=false;if(good)stats.facePass++}return}
    for(let links of choices[i]){for(let [x,y] of links)succ[x]=y;rec(i+1)}
  }rec(0)
 }
};

// Complete deterministic output; no external inputs.
function replay(){
 let rows=profiles().map(p=>({...p,...solve(p,5000000)}));
 let output='',traceParts=[];
 for(let P of rows){if(P.abort)throw Error('incomplete regional search');let s={profiles:0,fixFail:0,localPass:0,full:0,sphere:0,facePass:0};for(let tr of P.complete)physical(P,tr,s);
  let key=[P.L,P.u,P.v,P.mode,P.fc,P.xi,P.start,P.end,P.ret];
  let lines=P.complete.map(tr=>tr.map(([nm,act,r])=>{let k=P.ls.findIndex(x=>x.name===nm),a=P.ls[k].act.indexOf(act);return ''+k+a+r}).join('')).sort();
  if(new Set(lines).size!==lines.length||String(lines.length)!==P.count)throw Error('trace encoding');
  output+=JSON.stringify({key,traces:P.count,...s})+'\n';if(lines.length)traceParts.push({key,text:lines.join('\n')+'\n'});
 }
 return {output,traceParts};
}
return replay();
