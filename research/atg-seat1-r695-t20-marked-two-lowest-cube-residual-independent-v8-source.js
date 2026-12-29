function run(limit=1536){
const n=20, N=6*n, vd=h=>Math.floor(h/6), ax=h=>(h%6)>>1, sg=h=>h&1, hid=(v,i,s)=>6*v+2*i+s;
const neg=Array.from({length:N/2},(_,i)=>2*i),pos=neg.map(x=>x+1),all=Array.from({length:N},(_,i)=>i);
const eps=v=>v<16?((v&1)+(v>>1&1)+(v>>2&1))&1:0;
let mate=Array(N).fill(-1),r0=Array(N).fill(-1),r1=Array(N).fill(-1),r2=Array(N).fill(-1);
function order(R,A,e){if(e)A.reverse();for(let z=0;z<A.length;z++)R[A[z]]=A[(z+A.length-1)%A.length]}
for(let v=0;v<n;v++){
 for(let i=0;i<3;i++)mate[hid(v,i,0)]=v<16?hid(v^(1<<i),i,0):i===0?hid(16+((v-16)^2),0,0):hid(16+((v-16)^1),3-i,0);
 order(r0,[0,1,2].map(i=>hid(v,i,0)),eps(v));order(r2,[0,1,2].map(i=>hid(v,i,1)),eps(v));
 order(r1,[[0,1],[2,0],[1,1],[0,0],[2,1],[1,0]].map(([i,s])=>hid(v,i,s)),eps(v));
}
function ribbon(H,M,R,vertex,nn){
 const adj=Array.from({length:nn},()=>[]),active=new Set(H.map(vertex));
 for(const x of H){let y=M[x];if(y<0||M[y]!==x)throw Error('mate');adj[vertex(x)].push(vertex(y))}
 const label=Array(nn).fill(-1),C=[];
 for(const v of [...active].sort((a,b)=>a-b))if(label[v]<0){let l=C.length,q=[v];label[v]=l;for(let z=0;z<q.length;z++)for(let w of adj[q[z]])if(label[w]<0){label[w]=l;q.push(w)}C.push({vs:q.sort((a,b)=>a-b),E:0,fs:[],g:0})}
 for(let x of H)if(x<M[x])C[label[vertex(x)]].E++;
 const F=[],seen=new Set();
 for(let x of H)if(!seen.has(x)){let f=[],y=x;do{if(seen.has(y)||y<0||y===undefined)throw Error('rim');seen.add(y);f.push(y);y=R[M[y]]}while(y!==x);F.push(f);C[label[vertex(x)]].fs.push(f)}
 for(let c of C)c.g=(2-c.vs.length+c.E-c.fs.length)/2;
 return {C,F,label,adj};
}
const D=ribbon(neg,mate,r0,vd,n),lists=D.F.map(f=>{let x=f.map(h=>{let a=mate[h],b=r0[a];return hid(vd(a),3-ax(a)-ax(b),1)});x.unshift(x.pop());return x});
if(lists.length!==16||lists.map(x=>x.length).join(',')!==Array(12).fill(4).concat([4,2,4,2]).join(',')||new Set(lists.flat()).size!==60)throw Error('domain');
let ps=[],idx=Array.from({length:n},()=>Array.from({length:3},()=>Array.from({length:3},()=>[-1,-1]))),rot=[];
for(let v=0;v<n;v++)for(let j=0;j<3;j++){for(let i=0;i<3;i++)if(i!==j)for(let s of [0,1]){idx[v][j][i][s]=ps.length;ps.push([v,j,i,s])}
 let a=(j+1)%3,b=(j+2)%3;order(rot,[[a,1],[b,1],[a,0],[b,0]].map(([i,s])=>idx[v][j][i][s]),eps(v));}
const ph=ps.map((_,i)=>i),pv=p=>3*ps[p][0]+ps[p][1],proj=p=>hid(ps[p][0],ps[p][2],ps[p][3]);
const mk=new Set([0,4,8,12]),pmk=new Set([2,14,26,38]),fixed=[[1,2,0],[7,8,0],[0,6,0],[5,11,0]];
function put(i,j,f){let X=lists[i],Y=lists[j],m=X.length;if(m!==Y.length)throw Error('pair');for(let k=0;k<m;k++){let x=X[k],y=Y[(f-k+m)%m];mate[x]=y;mate[y]=x}}
function key(f){let z=f.indexOf(Math.min(...f));return f.slice(z).concat(f.slice(0,z)).join(',')}
const lowMap=new Set(D.F.map(key));
function compact(C){return C.map(c=>[c.vs,c.E,c.fs.map(f=>f.length).sort((a,b)=>a-b),c.g])}
function cube(c,G){if(c.vs.length!==8||c.g!==0||c.fs.length!==6||c.fs.some(f=>f.length!==4))return false;
 if(c.vs.some(v=>new Set(G.adj[v]).size!==3||G.adj[v].includes(v)))return false;
 for(let v of c.vs){let d=new Map([[v,0]]),q=[v];for(let z=0;z<q.length;z++)for(let w of G.adj[q[z]])if(!d.has(w)){d.set(w,d.get(q[z])+1);q.push(w)}let h=[0,0,0,0];for(let x of d.values())h[x]=(h[x]||0)+1;if(h.join(',')!=='1,3,3,1')return false}
 return true;
}
function dumb(c,G){return c.g===0&&c.E===3&&c.vs.length===2&&c.fs.map(f=>f.length).sort((a,b)=>a-b).join(',')==='1,1,4'&&c.vs.every(v=>G.adj[v].filter(w=>w===v).length===2)}
let counts=Array(7).fill(0),flags=[],keys=[],upperRows=[],middleRows=[],preplanar=[],surv=[],upperSig={};
outer:for(let a of [3,4,9,10])for(let b of [3,4,9,10])if(a!==b){let rem=[3,4,9,10].filter(x=>x!==a&&x!==b);
for(let p=0;p<64;p++)for(let d=0;d<2;d++){if(flags.length>=limit)break outer;
 const P=fixed.concat([[12,a,p&3],[14,b,(p>>2)&3],[rem[0],rem[1],(p>>4)&3],[13,15,d]]);
 let id=flags.length;keys.push([a,b,p,d]);flags.push(0);counts[0]++;
 for(const [i,j,f] of P)put(i,j,f);
 const H=ribbon(pos,mate,r2,vd,n),uc=compact(H.C),sig=JSON.stringify(uc.map(x=>[x[0].length,x[2],x[3]]).sort());upperSig[sig]=(upperSig[sig]||0)+1;
 let U=H.C.filter(c=>c.vs.some(v=>mk.has(v))),W=H.C.filter(c=>!c.vs.some(v=>mk.has(v)));
 if(U.length!==2||U.some(c=>!dumb(c,H)||c.vs.some(v=>!mk.has(v)))||U.map(c=>c.vs.join(',')).sort().join('|')!=='0,8|4,12'||W.length!==2||W.some(c=>!cube(c,H)))continue;
 counts[1]++;flags[id]=1;upperRows.push({id,P,upper:uc,h1:H.F});
 const M=ribbon(all,mate,r1,vd,n);
 if(M.C.length!==1||M.C.some(c=>c.fs.some(f=>f.length!==4)||c.g!==1+c.vs.length/4))continue;
 counts[2]++;flags[id]=2;middleRows.push({id,P,middle:compact(M.C),mid:M.F});
 const pm=Array(ps.length).fill(-1),frame=h=>{let i=ax(h),a=(i+1)%3,b=(i+2)%3;return eps(vd(h))?[a,b]:[b,a]};
 for(let x of all)if(x<mate[x]){let y=mate[x],A=frame(x),B=frame(y);for(let z=0;z<2;z++){let u=idx[vd(x)][A[z]][ax(x)][sg(x)],v=idx[vd(y)][B[1-z]][ax(y)][sg(y)];pm[u]=v;pm[v]=u;}}
 const G=ribbon(ph,pm,rot,pv,3*n),maps=[lowMap,new Set(M.F.map(key)),new Set(H.F.map(key))],seen=[new Set(),new Set(),new Set()];
 let good=true,levels={};
 for(let f of G.F){let ds=f.map(x=>ps[pm[x]][3]+ps[rot[pm[x]]][3]);if(ds.some(z=>z!==ds[0])){good=false;break}let d=ds[0],k=key(f.map(proj));if(!maps[d].has(k)||seen[d].has(k)){good=false;break}seen[d].add(k);levels[f[0]]=d}
 if(!good||seen.some((z,j)=>z.size!==maps[j].size))continue;
 counts[3]++;flags[id]=3;let row={id,P,upper:uc,middle:compact(M.C),physical:compact(G.C),physicalRims:G.F.map(f=>f.map(x=>ps[x])),level:G.F.map(f=>levels[f[0]]),h0:D.F,h1:H.F,mid:M.F};preplanar.push(row);
 if(G.C.some(c=>c.g!==0))continue;
 counts[4]++;flags[id]=4;
 if(G.C.length!==2)continue;
 counts[5]++;flags[id]=5;
 if(G.C.some(c=>c.vs.filter(v=>pmk.has(v)).length!==2||c.fs.filter(f=>levels[f[0]]===0&&f.length===2).length!==1))continue;
 counts[6]++;flags[id]=6;surv.push(row);
}}
return {low:compact(D.C),rims:D.F,lists,counts,flags:flags.join(''),keys,upperRows,middleRows,preplanar,surv,upperSig};
}
return run(limit)