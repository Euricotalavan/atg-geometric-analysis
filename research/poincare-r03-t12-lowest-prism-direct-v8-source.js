
function run(){
const q=1;
const n=12,L=6*n,hh=(v,k,s)=>6*v+2*k+s,vh=h=>Math.floor(h/6),kh=h=>Math.floor(h%6/2),sh=h=>h%2,pp=(v,i,k,s)=>18*v+6*i+2*k+s,vp=p=>Math.floor(p/18),ip=p=>Math.floor(p%18/6),kp=p=>Math.floor(p%6/2),sp=p=>p%2;
const eps=v=>(v%6+Math.floor(v/6))%2;
const allL=Array.from({length:L},(_,i)=>i),neg=allL.filter(h=>!sh(h)),pos=allL.filter(h=>sh(h)),allP=[];
const mate=Array(L).fill(-1),r0=Array(L).fill(-1),r1=Array(L).fill(-1),r2=Array(L).fill(-1),rp=Array(18*n).fill(-1);
function rot(R,s,v){if(eps(v))s.reverse();for(let i=0;i<s.length;i++)R[s[i]]=s[(i+s.length-1)%s.length];}
for(let v=0;v<n;v++){
 for(let i=0;i<3;i++){let k=v%6,z=Math.floor(v/6),w=i===2?6*(1-z)+k:6*z+(i===k%2?(k+1)%6:(k+5)%6);mate[hh(v,i,0)]=hh(w,i,0);}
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
const low=ribbon(neg,mate,r0,vh,n),faces=low.F.map(f=>f.map(h=>vh(h))),lists=low.F.map(f=>f.map((h,i)=>hh(vh(h),3-kh(h)-kh(mate[f[(i+f.length-1)%f.length]]),1))),faceI=lists.map(f=>kh(f[0]));
if(lists.length!==8||new Set(lists.flat()).size!==36||lists.filter(a=>a.length===6).length!==2||lists.filter(a=>a.length===4).length!==6)throw Error('associated rays');
function pairings(a){if(!a.length)return [[]];let out=[];for(let j=1;j<a.length;j++)for(let b of pairings(a.slice(1).filter(x=>x!==a[j])))out.push([[a[0],a[j]],...b]);return out;}
function key(a){let i=a.indexOf(Math.min(...a));return a.slice(i).concat(a.slice(0,i)).join(',');}
const lmap=new Set(low.F.map(key)),stats={all:0,middle:0,upperGenus:0,projection:0,color:0,planar:0,unmarked:0},flags=[],surv=[],hist={},planarRows=[],prePlanar=[];
function test(P){stats.all++;let idx=flags.length;flags.push(0);
 for(let z=0;z<P.length;z++){let [a,b,f]=P[z],A=lists[a],B=lists[b];for(let j=0;j<A.length;j++){let x=A[j],y=B[(A.length+f-j)%A.length];mate[x]=y;mate[y]=x;}}
 let M=ribbon(allL,mate,r1,vh,n);if(M.stats.some(x=>x.g!==1+x.vs.length/4||x.lens.some(k=>k!==4)))return;stats.middle++;flags[idx]=1;
 let U=ribbon(pos,mate,r2,vh,n);if(U.stats.map(x=>x.vs.length+":"+x.g+":"+x.lens.join(",")).sort().join("|")!=="2:0:1,1,4|2:0:1,1,4|8:0:4,4,4,4,4,4")return;stats.upperGenus++;flags[idx]=2;
 let pm=Array(18*n).fill(-1);
 function frame(h){let i=kh(h),j=(i+1)%3,k=(i+2)%3;return eps(vh(h))?[j,k]:[k,j];}
 for(let h of allL)if(h<mate[h]){let g=mate[h],a=frame(h),b=frame(g);
 for(let j=0;j<2;j++){let p=pp(vh(h),a[j],kh(h),sh(h)),q=pp(vh(g),b[1-j],kh(g),sh(g));pm[p]=q;pm[q]=p;}}
 let W=ribbon(allP,pm,rp,p=>3*vp(p)+ip(p),3*n),maps=[lmap,new Set(M.F.map(key)),new Set(U.F.map(key))],seen=[new Set(),new Set(),new Set()];
 for(let F of W.F){let d=sp(pm[F[0]])+sp(rp[pm[F[0]]]);if(F.some(p=>sp(pm[p])+sp(rp[pm[p]])!==d))return;let k=key(F.map(p=>hh(vp(p),kp(p),sp(p))));if(!maps[d].has(k)||seen[d].has(k))return;seen[d].add(k);}
 if(seen.some((s,i)=>s.size!==maps[i].size))return;stats.projection++;flags[idx]=3;
 stats.color++;flags[idx]=4;
 prePlanar.push({id:idx,P,upper:U.stats,middle:M.stats,physicalStats:W.stats,h0:low.F,h1:U.F,mid:M.F,physical:W.F});if(W.stats.some(x=>x.g!==0))return;stats.planar++;flags[idx]=5;
 let signature=U.stats.map(x=>x.vs.length+':'+x.g+':'+x.lens.join(',')).sort().join('|')+';P='+W.stats.map(x=>x.vs.length+':'+x.lens.join(',')).sort().join('|');hist[signature]=(hist[signature]||0)+1;
 planarRows.push({id:idx,P,upper:U.stats,middle:M.stats,physicalStats:W.stats,h0:low.F,h1:U.F,mid:M.F,physical:W.F});
 if(W.stats.length!==1)return;stats.unmarked++;flags[idx]=6;
 surv.push({id:idx,P,upper:U.stats,middle:M.stats,physicalStats:W.stats,h0:low.F,h1:U.F,mid:M.F,physical:W.F});
}
const hex=lists.map((x,i)=>x.length===6?i:-1).filter(x=>x>=0),sq=lists.map((x,i)=>x.length===4?i:-1).filter(x=>x>=0);for(let P of pairings(sq))for(let f=0;f<6;f++)for(let k=0;k<64;k++){test([[hex[0],hex[1],f],...P.map(([a,b],j)=>[a,b,k>>(2*j)&3])]);}
return {q,faces,faceI,lists,stats,flags:flags.join(''),hist,surv,planarRows,prePlanar};
}
return run()