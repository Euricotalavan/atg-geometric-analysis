
function run(){
const n=12,L=72,hh=(v,k,s)=>6*v+2*k+s,vh=h=>Math.floor(h/6),kh=h=>Math.floor(h%6/2),sh=h=>h%2,pp=(v,i,k,s)=>18*v+6*i+2*k+s,vp=p=>Math.floor(p/18),ip=p=>Math.floor(p%18/6),kp=p=>Math.floor(p%6/2),sp=p=>p%2;
const eps=v=>v<8?((v&1)+(v>>1&1)+(v>>2&1))%2:0;
const allL=Array.from({length:L},(_,i)=>i),neg=allL.filter(h=>!sh(h)),pos=allL.filter(h=>sh(h)),allP=[];
const mate=Array(L).fill(-1),r0=Array(L).fill(-1),r1=Array(L).fill(-1),r2=Array(L).fill(-1),rp=Array(18*n).fill(-1);
function rot(R,s,v){if(eps(v))s.reverse();for(let i=0;i<s.length;i++)R[s[i]]=s[(i+s.length-1)%s.length];}
for(let v=0;v<n;v++){
 for(let i=0;i<3;i++)mate[hh(v,i,1)]=v<8?hh(v^(1<<i),i,1):i===0?hh(v^1,0,1):hh(v,3-i,1);
 rot(r0,[hh(v,0,0),hh(v,1,0),hh(v,2,0)],v);rot(r1,[hh(v,0,1),hh(v,2,0),hh(v,1,1),hh(v,0,0),hh(v,2,1),hh(v,1,0)],v);rot(r2,[hh(v,0,1),hh(v,1,1),hh(v,2,1)],v);
 for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3;rot(rp,[pp(v,i,j,1),pp(v,i,k,1),pp(v,i,j,0),pp(v,i,k,0)],v);for(let a of [j,k])for(let s of [0,1])allP.push(pp(v,i,a,s));}
}
allP.sort((a,b)=>a-b);
function ribbon(H,M,R,V,nn){
 let par=Array.from({length:nn},(_,i)=>i);
 function root(x){while(par[x]!==x){par[x]=par[par[x]];x=par[x];}return x;}
 for(let h of H){let a=root(V(h)),b=root(V(M[h]));if(a!==b)par[b]=a;}
 let labs=Array.from({length:nn},(_,i)=>root(i)),D=new Map();
 for(let h of H){let v=V(h),c=labs[v];if(!D.has(c))D.set(c,{vs:new Set(),e:0,faces:[]});let x=D.get(c);x.vs.add(v);if(h<M[h])x.e++;}
 let seen=new Set(),F=[];
 for(let h of H)if(!seen.has(h)){let x=h,a=[];while(!seen.has(x)){seen.add(x);a.push(x);x=R[M[x]];if(x===undefined||x<0)throw Error('walk');}if(x!==h)throw Error('rim');F.push(a);D.get(labs[V(h)]).faces.push(a);}
 let stats=[...D.values()].map(x=>({vs:[...x.vs].sort((a,b)=>a-b),e:x.e,lens:x.faces.map(f=>f.length).sort((a,b)=>a-b),g:(2-x.vs.size+x.e-x.faces.length)/2}));return {F,stats};
}
const U=ribbon(pos,mate,r2,vh,n),R=U.F.map(f=>f.map(h=>{let a=mate[h],b=r2[a];return hh(vh(a),3-kh(a)-kh(b),0);}));
if(new Set(R.flat()).size!==36||R.flat().some(x=>sh(x)))throw Error('associated rays');
const squares=R.map((f,i)=>f.length===4?i:-1).filter(i=>i>=0),monos=R.map((f,i)=>f.length===1?i:-1).filter(i=>i>=0);
if(squares.length!==8||monos.length!==4)throw Error('upper roster');
function pairings(a){if(!a.length)return [[]];let out=[];for(let j=1;j<a.length;j++)for(let b of pairings(a.slice(1).filter(x=>x!==a[j])))out.push([[a[0],a[j]],...b]);return out;}
function key(a){let i=a.indexOf(Math.min(...a));return a.slice(i).concat(a.slice(0,i)).join(',');}
const umap=new Set(U.F.map(key)),stats={all:0,loopless:0,bipartite:0,lowerCube:0,lowerGenus:0,middle:0,projection:0,planar:0},flags=[],surv=[],hist={};
function test(P,ms,Q){stats.all++;let idx=flags.length;flags.push(0);
 for(let z=0;z<4;z++){let [a,b]=P[z],A=R[a],B=R[b];for(let j=0;j<4;j++){let x=A[j],y=B[(4+ms[z]-j)%4];mate[x]=y;mate[y]=x;}}
 for(let [a,b] of Q){let x=R[a][0],y=R[b][0];mate[x]=y;mate[y]=x;}
 if(neg.some(h=>vh(h)===vh(mate[h])))return;stats.loopless++;flags[idx]=1;
 let col=Array(n).fill(-1);
 for(let v=0;v<n;v++)if(col[v]<0){col[v]=0;let q=[v];for(let k=0;k<q.length;k++){let a=q[k];for(let i=0;i<3;i++){let b=vh(mate[hh(a,i,0)]);if(col[b]<0){col[b]=col[a]^1;q.push(b);}else if(col[a]===col[b])return;}}}
 stats.bipartite++;flags[idx]=2;
 let D=ribbon(neg,mate,r0,vh,n),C=D.stats.filter(x=>x.vs.length===8&&x.g===0&&x.lens.length===6&&x.lens.every(k=>k===4)&&x.vs.every(v=>new Set([0,1,2].map(i=>vh(mate[hh(v,i,0)]))).size===3));if(C.length!==1)return;
 stats.lowerCube++;flags[idx]=3;
 if(D.stats.some(x=>x.g<0||!Number.isInteger(x.g)||x.g>1))return;
 stats.lowerGenus++;flags[idx]=4;
 let M=ribbon(allL,mate,r1,vh,n);if(M.stats.some(x=>x.g!==1+x.vs.length/4||x.lens.some(k=>k!==4)))return;
 stats.middle++;flags[idx]=5;
 let pm=Array(18*n).fill(-1);
 function frame(h){let i=kh(h),j=(i+1)%3,k=(i+2)%3;return eps(vh(h))?[j,k]:[k,j];}
 for(let h of allL)if(h<mate[h]){let g=mate[h],a=frame(h),b=frame(g);
 for(let j=0;j<2;j++){let p=pp(vh(h),a[j],kh(h),sh(h)),q=pp(vh(g),b[1-j],kh(g),sh(g));pm[p]=q;pm[q]=p;}}
 let W=ribbon(allP,pm,rp,p=>3*vp(p)+ip(p),3*n),maps=[new Set(D.F.map(key)),new Set(M.F.map(key)),umap],seen=[new Set(),new Set(),new Set()];
 for(let F of W.F){let d=sp(pm[F[0]])+sp(rp[pm[F[0]]]);if(F.some(p=>sp(pm[p])+sp(rp[pm[p]])!==d))return;let k=key(F.map(p=>hh(vp(p),kp(p),sp(p))));if(!maps[d].has(k)||seen[d].has(k))return;seen[d].add(k);}
 if(seen.some((s,i)=>s.size!==maps[i].size))return;stats.projection++;flags[idx]=6;
 if(W.stats.some(x=>x.g!==0))return;stats.planar++;flags[idx]=7;
 let signature=D.stats.map(x=>x.vs.length+':'+x.g+':'+x.lens.join(',')).sort().join('|')+';P='+W.stats.map(x=>x.vs.length+':'+x.lens.join(',')).sort().join('|');hist[signature]=(hist[signature]||0)+1;
 surv.push({P,ms,Q,lower:D.stats,middle:M.stats,physicalStats:W.stats,h0:D.F,h1:U.F,mid:M.F,physical:W.F});
}
for(let P of pairings(squares))for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++)for(let Q of pairings(monos))test(P,[a,b,c,d],Q);
return {upper:U,associated:R,squares,monos,stats,flags:flags.join(''),hist,surv};
}
return run()