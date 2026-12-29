function replay(){
 const n=28,N=6*n,h=(v,a,s)=>6*v+2*a+s,v=h=>Math.floor(h/6),i=h=>Math.floor(h%6/2),s=h=>h%2,p=(v,j,a,s)=>18*v+6*j+2*a+s,V=p=>Math.floor(p/18),J=p=>Math.floor(p%18/6),K=p=>Math.floor(p%6/2),S=p=>p%2;
 const eps=w=>w<16?((w&1)+(w>>1&1)+(w>>2&1))%2:((w-16)%6+Math.floor((w-16)/6))%2;
 const H=Array.from({length:N},(_,x)=>x),neg=H.filter(x=>!s(x)),pos=H.filter(s),P=[];
 const m=Array(N).fill(-1),r0=Array(N).fill(-1),r1=Array(N).fill(-1),r2=Array(N).fill(-1),rp=Array(18*n).fill(-1);
 function R(out,a,w){if(eps(w))a.reverse();for(let j=0;j<a.length;j++)out[a[j]]=a[(j+a.length-1)%a.length];}
 for(let w=0;w<n;w++){
  for(let a=0;a<3;a++){let z=Math.floor((w-16)/6),k=(w-16)%6,ww=w<16?w^(1<<a):a===2?16+6*(1-z)+k:16+6*z+(a===k%2?(k+1)%6:(k+5)%6);m[h(w,a,0)]=h(ww,a,0);}
  R(r0,[h(w,0,0),h(w,1,0),h(w,2,0)],w);R(r1,[h(w,0,1),h(w,2,0),h(w,1,1),h(w,0,0),h(w,2,1),h(w,1,0)],w);R(r2,[h(w,0,1),h(w,1,1),h(w,2,1)],w);
  for(let j=0;j<3;j++){let a=(j+1)%3,b=(j+2)%3;R(rp,[p(w,j,a,1),p(w,j,b,1),p(w,j,a,0),p(w,j,b,0)],w);for(let i=0;i<3;i++)if(i!==j)for(let z=0;z<2;z++)P.push(p(w,j,i,z));}
 }
 function ribbon(H,m,R,v,N){let adj=Array.from({length:N},()=>[]),seenV=new Set(H.map(v)),cc=Array(N).fill(-1),C=[],F=[],seen=new Set();
  for(let h of H){if(m[m[h]]!==h)throw Error('mate');adj[v(h)].push(v(m[h]));}
  for(let x of [...seenV].sort((a,b)=>a-b))if(cc[x]<0){let id=C.length,Q=[x],vv=[];cc[x]=id;for(let j=0;j<Q.length;j++){let w=Q[j];vv.push(w);for(let y of adj[w])if(cc[y]<0){cc[y]=id;Q.push(y);}}vv.sort((a,b)=>a-b);C.push({vs:vv,E:vv.reduce((z,w)=>z+adj[w].length,0)/2,faces:[],g:0});}
  for(let h of H)if(!seen.has(h)){let q=[],x=h;do{if(x<0||x===undefined||seen.has(x))throw Error('walk');q.push(x);seen.add(x);x=R[m[x]];}while(x!==h);F.push(q);C[cc[v(h)]].faces.push(q);}
  for(let c of C)c.g=(2-c.vs.length+c.E-c.faces.length)/2;
  return {F,C,cc};
 }
 const low=ribbon(neg,m,r0,v,n),faces=low.F.map(f=>f.map(v)),lists=low.F.map(f=>f.map((a,j)=>{let b=m[f[(j+f.length-1)%f.length]];if(v(a)!==v(b)||i(a)===i(b))throw Error('corner');return h(v(a),3-i(a)-i(b),1);}));
 const expected=[[0,1,3,2],[0,2,6,4],[0,4,5,1],[1,5,7,3],[2,3,7,6],[4,6,7,5],[8,9,11,10],[8,10,14,12],[8,12,13,9],[9,13,15,11],[10,11,15,14],[12,14,15,13],[16,17,18,19,20,21],[16,21,27,22],[16,22,23,17],[17,23,24,18],[18,24,25,19],[19,25,26,20],[20,26,27,21],[22,27,26,25,24,23]];
 if(JSON.stringify(faces)!==JSON.stringify(expected)||new Set(lists.flat()).size!==84)throw Error('registry');
 const fix=[[1,2,0],[7,8,0],[0,6,0],[5,11,0]],free=[3,4,9,10],chosen=[13,14,16,17];
 function C(x){let w=v(x)%8;return (w&3)!==3;} function extS(x){let k=(v(x)-16)%6;return k!==0&&k!==3;}
 function phase(a,b){let good=[];for(let f=0;f<4;f++)if(lists[a].every((x,j)=>C(x)===extS(lists[b][(f-j+4)%4])))good.push(f);if(good.length!==1)throw Error('unique phase');return good[0];}
 function perms(a){if(!a.length)return [[]];return a.flatMap((x,j)=>perms(a.filter((_,k)=>k!==j)).map(y=>[x,...y]));}
 function key(a){let j=a.indexOf(Math.min(...a));return a.slice(j).concat(a.slice(0,j)).join(',');}
 function compact(C){return C.map(c=>({vs:c.vs,E:c.E,lens:c.faces.map(f=>f.length).sort((a,b)=>a-b),g:c.g}));}
 let stats=Array(7).fill(0),flags=[],keys=[],upperRows=[],preplanar=[],surv=[],upperTested=[],hist={};
 const lowerKeys=new Set(low.F.map(key));
 function test(Q){
  const id=flags.length;flags.push(0);keys.push(Q);stats[0]++;
  for(let [a,b,f] of Q){let A=lists[a],B=lists[b];if(A.length!==B.length)throw Error('length');for(let j=0;j<A.length;j++){let x=A[j],y=B[(f-j+A.length)%A.length];m[x]=y;m[y]=x;}}
  let mid=ribbon(H,m,r1,v,n);if(mid.C.some(c=>c.g!==1+c.vs.length/4||c.faces.some(a=>a.length!==4)))return;stats[1]++;flags[id]=1;
  let up=ribbon(pos,m,r2,v,n);let U=compact(up.C);let sig=U.map(c=>c.vs.length+":"+c.g+":"+c.lens.join(",")).sort().join("|");hist[sig]=(hist[sig]||0)+1;upperTested.push({id,Q,upper:U,upperRims:up.F,middle:compact(mid.C),middleRims:mid.F});if(U.map(c=>c.vs.length+':'+c.g+':'+c.lens.join(',')).sort().join('|')!=='2:0:1,1,4|2:0:1,1,4|8:0:4,4,4,4,4,4|8:0:4,4,4,4,4,4|8:0:4,4,4,4,4,4'||!U.some(c=>c.vs.join(',')==='0,8')||!U.some(c=>c.vs.join(',')==='4,12'))return;stats[2]++;flags[id]=2;upperRows.push({id,Q,upper:U,h1:up.F,mid:mid.F});
  let a=Array(18*n).fill(-1);function frame(x){let k=i(x),j=(k+1)%3,l=(k+2)%3;return eps(v(x))?[j,l]:[l,j];}
  for(let x of H)if(x<m[x]){let y=m[x],A=frame(x),B=frame(y);for(let j=0;j<2;j++){let a0=p(v(x),A[j],i(x),s(x)),b0=p(v(y),B[1-j],i(y),s(y));a[a0]=b0;a[b0]=a0;}}
  let W=ribbon(P,a,rp,x=>3*V(x)+J(x),3*n),maps=[lowerKeys,new Set(mid.F.map(key)),new Set(up.F.map(key))],seen=[new Set(),new Set(),new Set()];
  for(let f of W.F){let d=S(a[f[0]])+S(rp[a[f[0]]]);if(f.some(x=>S(a[x])+S(rp[a[x]])!==d))return;let k=key(f.map(x=>h(V(x),K(x),S(x))));if(!maps[d].has(k)||seen[d].has(k))return;seen[d].add(k);}
  if(seen.some((x,i)=>x.size!==maps[i].size))return;stats[3]++;flags[id]=3;
  let row={id,Q,upper:U,middle:compact(mid.C),physical:compact(W.C),h0:low.F,h1:up.F,mid:mid.F,physicalRims:W.F};
  preplanar.push(row);
  if(W.C.some(c=>c.g!==0))return;stats[4]++;flags[id]=4;
  if(W.C.length!==1)return;stats[5]++;flags[id]=5;surv.push(row);stats[6]++;flags[id]=6;
 }
 for(let P of perms(chosen))for(let f of [0,3])for(let g=0;g<4;g++)test([...fix,...free.map((a,j)=>[a,P[j],phase(a,P[j])]),[12,19,f],[15,18,g]]);
 return {faces,lists,phases:free.map(a=>chosen.map(b=>phase(a,b))),stats,flags:flags.join(''),keys,upperRows,preplanar,surv,upperTested,hist};
}return replay();