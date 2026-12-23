
const bar={a:"A",A:"a",b:"B",B:"b"};
const inv=s=>[...s].reverse().map(x=>bar[x]).join("");
function red(w){const r=[];for(const x of w){if(r.at(-1)===bar[x])r.pop();else r.push(x)}return r.join("")}
function cyc(w){let v=red(w);while(v.length&&v[0]===bar[v.at(-1)])v=v.slice(1,-1);return v;}

function diskRibbon(w,slots){
 let N=w.length, rot=[],tau=[],lower=[],labels=[],cert={a:[],b:[]};
 [...w].forEach((x,i)=>{
  let left=(2*i+2*N-1)%(2*N),right=2*i,s=x.toLowerCase(),p=x===s?left:right,q=x===s?right:left;
  cert[s].push(p);tau[p]=q;tau[q]=p;lower[p]=true;lower[q]=false;labels[p]=s;labels[q]=bar[s];
 });
 for(const [c,L] of slots.split("|").map((s,i)=>["ab"[i],s.split(".").map(Number)])){
  if(L.length!==cert[c].length||new Set(L).size!==L.length||L.some(d=>!cert[c].includes(d)))throw Error("bad ribbon slots");
  for(let i=0;i<L.length;i++){let o=L[i],p=L[(i+1)%L.length];rot[o]=p;rot[tau[p]]=tau[o];}
 }
 let F=[],n=0;
 for(let x=0;x<2*N;x++)if(F[x]===undefined){let y=x;do{F[y]=n;y=rot[y^1];}while(y!==x);n++;}
 if(n!==N-2)throw Error("nonplanar ribbon");
 return {w,N,rot,tau,lower,F,n,labels};
}
const div=(x,y)=>y?div(y,x%y):Math.abs(x);const gcd=v=>v.reduce(div,0);const det=(x,y,z)=>x[0]*(y[1]*z[2]-y[2]*z[1])-x[1]*(y[0]*z[2]-y[2]*z[0])+x[2]*(y[0]*z[1]-y[1]*z[0]);
const sum=(w,x)=>[...w].filter(c=>c===x).length-[...w].filter(c=>c===bar[x]).length;
function per(o,mark){let {w,N,L,rot,tau,lower,F,n,labels}=o;
 const id=[],E=[],prev=[];rot.forEach((q,p)=>{prev[q]=p;if(lower[p]){let i=E.length+1,other=tau[q];E.push([F[q],F[tau[p]],labels[p]]);id[p]=i;id[other]=-i;}});
 const W=[],T=new Set();W[0]="";for(let t=0;t<n;t++)for(let i=0;i<E.length;i++){let [u,v,c]=E[i];if(W[u]!==undefined&&W[v]===undefined){W[v]=red(W[u]+c);T.add(i+1);}else if(W[v]!==undefined&&W[u]===undefined){W[u]=red(W[v]+bar[c]);T.add(i+1);}}
 let loops=[],straddles=[];for(let i=0;i<E.length;i++)if(!T.has(i+1)){let [u,v,c]=E[i];loops.push(red(W[u]+c+inv(W[v])));straddles.push(i+1);} 
 const s1=[],s2=[];
 for(let j=0;j<N;j++){let terminal=(2*j+2*N-1)%(2*N);s1.push(id[terminal]);s2.push(id[prev[terminal]]);}
 const src=i=>E[Math.abs(i)-1][i>0?0:1],dst=i=>E[Math.abs(i)-1][i>0?1:0];for(const ss of [s1,s2])for(let j=0;j<ss.length;j++)if(dst(ss[j])!==src(ss[(j+1)%ss.length]))throw Error("corner walk not continuous");const wa=S=>S.map(i=>i>0?E[i-1][2]:bar[E[-1-i][2]]).join("");if(wa(s1)!==w||wa(s2)!==w)throw Error("wrong boundary reading");
 const bvec=S=>straddles.map(i=>S.reduce((a,x)=>x===i?a+1:x===-i?a-1:a,0));
 const v=bvec(s1),v2=bvec(s2);if(gcd(v)!==1||v.some((x,i)=>x!==v2[i]))throw Error("wrong cap classes");
 let a=sum(w,"a"),b=sum(w,"b");if(div(a,b)!==1)throw Error("wrong abel");const chi=s=>b*sum(s,"a")-a*sum(s,"b");let ch=loops.map(chi);

 if(v.some((x,i)=>x!==mark.cap[i]))throw Error("wrong saved cap vector");
 const mk=V=>({V,e:V.reduce((z,t,i)=>z+t*ch[i],0),w:red(V.map((t,i)=>(t>=0?loops[i]:inv(loops[i])).repeat(Math.abs(t))).join(""))});
 if(!mark.M)return {E,loops,straddles,v,ch};
 const m=mk(mark.M),l=mk(mark.L);
 if(m.e!==1||l.e!==0||Math.abs(det(v,m.V,l.V))!==1)throw Error("wrong physical marking");
 return {E,loops,straddles,v,ch,m,l};
}

const tab={"AAABaBabbbbaBaB":{"raw":"AAAbabaBBBBabab","slots":"0.2.4.21.7.25.11|6.19.17.15.13.28.10.24","cap":[1,-1,1],"M":[-1,-1,0],"L":[-3,-2,0],"A":[[[1,7,8,9,10,11,4,3,2],-5,2,"a","b","aaaabbbbb"]],"range":[-2,1],"G":[{"n":5,"r":0,"m":5,"a":[0,1,3,4,2],"b":[1,2,0,3,4]},{"n":5,"r":2,"m":3,"a":[0,2,1,4,3],"b":[1,3,4,2,0]},{"n":5,"r":3,"m":5,"a":[1,2,3,4,0],"b":[0,1,3,4,2]},{"n":6,"r":1,"m":4,"a":[0,2,3,4,5,1],"b":[1,2,0,4,5,3]}]},"AAABaBabbbaBaB":{"raw":"AABBBBAAbababab","slots":"0.2.4.19.7.23.11|6.17.15.13.26.10.22","cap":[1,-1,1],"M":[2,1,0],"L":[4,4,-1],"A":[[[1,7,8,9,10,4,3,2],-8,3,"a","b","aaaabbbb"]],"range":[-1,0],"G":[{"n":5,"r":0,"m":2,"a":[1,2,3,4,0],"b":[1,2,4,0,3]},{"n":6,"r":4,"m":5,"a":[0,1,3,2,5,4],"b":[2,3,0,4,5,1]}]},"AABaBAABabbbbaB":{"raw":"AABaBAABabbbbaB","slots":"0.10.15.5.25.2.12|4.14.28.8.17.19.21.23","cap":[-1,-1,1],"M":[0,1,0],"L":[1,-4,0],"A":[[[-7,-8],-1,0,"a","b","ab"]],"range":null},"AABBAABaB":{"raw":"AABBAbabababABB","slots":"0.8.13.2.10|4.12.16.6","cap":[-1,0,-1],"A":[],"range":null},"AABaBAABabbaB":{"raw":"AAbaBBabAbaBBab","slots":"0.10.15.5.21.2.12|4.14.24.8.17.19","cap":[-1,-1,1],"M":[0,-1,0],"L":[0,3,-1],"A":[[[-7,-8],1,0,"a","b","ab"]],"range":null},"AABAAbb":{"raw":"ABABABababbabaB","slots":"0.6.2.8|4.9.11","cap":[-1,-1,0],"A":[],"range":null},"AAABaabbbaaB":{"raw":"ABABAbabaBBabab","slots":"0.4.17.7.2.19.9|6.15.13.11.22","cap":[-1,0,1],"M":[1,1,0],"L":[-1,0,0],"A":[[[1,5,6,7,8,9,4,3,2],1,0,"a","b","aaaaabbbb"],[[1,5,6,7,-11,-10,4,3,2],1,1,"a","aab","aaaaaaabb"]],"range":[-9,10],"G":[{"n":6,"r":0,"m":3,"a":[0,2,3,4,5,1],"b":[1,0,5,2,3,4]},{"n":7,"r":0,"m":4,"a":[0,1,3,4,5,6,2],"b":[2,3,0,5,1,4,6]},{"n":5,"r":0,"m":5,"a":[1,2,3,4,0],"b":[0,3,4,1,2]},{"n":7,"r":0,"m":7,"a":[0,1,3,4,5,6,2],"b":[1,2,5,3,6,0,4]},{"n":5,"r":4,"m":5,"a":[0,1,3,4,2],"b":[1,2,3,4,0]},{"n":7,"r":1,"m":7,"a":[1,2,3,4,5,6,0],"b":[0,1,4,5,6,2,3]},{"p":13,"a":[0,1,12,2],"b":[1,0,7,1],"r":2,"m":6},{"p":17,"a":[0,1,16,7],"b":[0,3,11,14],"r":7,"m":9}]},"AAABabbaBabbaB":{"raw":"ABAbaBaBabABAbb","slots":"0.2.4.13.23.7.17|6.11.21.9.19.26.16","cap":[1,1,1],"M":[0,0,-1],"L":[0,1,1],"A":[[[1,10,11,-13,4,3,2],1,0,"a","ab","aaaaabb"],[[1,10,11,12,4,3,2],1,1,"a","b","aaaabbb"]],"range":[-9,10],"G":[{"n":6,"r":1,"m":3,"a":[1,0,3,4,5,2],"b":[0,2,3,1,4,5]},{"n":7,"r":1,"m":4,"a":[0,2,1,4,5,6,3],"b":[3,2,5,4,0,1,6]},{"n":5,"r":1,"m":5,"a":[0,2,1,4,3],"b":[1,3,2,0,4]},{"n":7,"r":1,"m":7,"a":[0,2,1,4,5,6,3],"b":[1,3,2,0,5,6,4]},{"n":5,"r":2,"m":5,"a":[1,2,3,4,0],"b":[0,3,4,1,2]},{"n":7,"r":0,"m":7,"a":[0,1,3,4,5,6,2],"b":[2,3,1,4,5,6,0]},{"p":17,"a":[0,1,16,3],"b":[1,0,10,1],"r":3,"m":9},{"p":13,"a":[0,1,12,2],"b":[1,6,1,7],"r":5,"m":6}]},"AABaBAABabbbaB":{"raw":"ABAbaBBabABAbab","slots":"0.10.15.5.23.2.12|4.14.26.8.17.19.21","cap":[-1,-1,1],"M":[0,0,1],"L":[0,1,0],"A":[[[-11,-10,-5,-6,-7,-13,-12],-1,0,"a","b","aaabbbb"],[[-11,-10,-5,-6,8,-13,-12],-1,1,"ba","b","aabbbbb"]],"range":[-10,9],"G":[{"n":6,"r":0,"m":3,"a":[0,1,2,4,5,3],"b":[1,3,5,4,0,2]},{"n":7,"r":0,"m":4,"a":[0,2,3,1,5,6,4],"b":[1,2,4,3,0,6,5]},{"n":5,"r":0,"m":5,"a":[0,1,3,4,2],"b":[2,3,0,1,4]},{"n":7,"r":0,"m":7,"a":[0,2,3,1,5,6,4],"b":[1,0,2,4,5,6,3]},{"n":5,"r":1,"m":5,"a":[0,2,1,4,3],"b":[1,3,4,2,0]},{"n":7,"r":6,"m":7,"a":[1,2,3,4,5,6,0],"b":[0,2,3,4,6,5,1]},{"p":17,"a":[0,1,16,2],"b":[1,4,13,2],"r":2,"m":9},{"p":13,"a":[0,1,12,5],"b":[1,0,12,1],"r":4,"m":6}]},"AABabABaBAbaB":{"raw":"ABBAbaBAbabABab","slots":"0.2.21.10.13.18.5|4.19.12.16.7.24","cap":[-1,0,-1],"M":[1,0,0],"L":[-4,-1,2],"A":[[[7],1,0,"a","b","b"]],"range":null},"AABaBAbabABaB":{"raw":"ABBAbabABaBAbab","slots":"0.10.5.21.18.2.13|4.11.15.24.8.20","cap":[-1,0,-1],"M":[1,0,0],"L":[-3,-1,0],"A":[[[5],1,0,"a","b","b"]],"range":null}};
const mats=(p,A,B)=>[(A[0]*B[0]+A[1]*B[2])%p,(A[0]*B[1]+A[1]*B[3])%p,(A[2]*B[0]+A[3]*B[2])%p,(A[2]*B[1]+A[3]*B[3])%p];
const equals=(x,y)=>x.length===y.length&&x.every((z,i)=>z===y[i]);
const perms=(a,b)=>a.map(x=>b[x]);
function det2(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}

function assert(b,s){if(!b)throw Error(s);}
function cycEq(w,z){w=cyc(w);z=cyc(z);return w.length===z.length&&((w+w).includes(z)||(w+w).includes(inv(z)));}
function verifyGroup(w,m,l,t){
 let M,I,isI,neg;
 if(t.p){const p=t.p;M=(a,b)=>mats(p,a,b);I=[1,0,0,1];
   isI=a=>equals(a,I)||equals(a,[p-1,0,0,p-1]);
   neg=a=>[a[3],(p-a[1])%p,(p-a[2])%p,a[0]];
   for(const a of [t.a,t.b])assert((a[0]*a[3]-a[1]*a[2]+p*p)%p===1,"not SL2");
 }else{M=perms;I=Array.from({length:t.n},(_,i)=>i);isI=a=>equals(a,I);neg=a=>I.map(i=>a.indexOf(i));
    for(const a of [t.a,t.b])assert(a.every(x=>I.includes(x))&&new Set(a).size===I.length,"not a permutation");
 }
 const d={a:t.a,A:neg(t.a),b:t.b,B:neg(t.b)},image=s=>[...s].reduce((a,x)=>M(a,d[x]),I);
 assert(isI(image(w))&&!isI(image("abAB")),"bad nonabelian quotient");
 const U=image(m),V=image(l);
 assert(isI(M(M(M(U,V),neg(U)),neg(V))),"wrong peripheral commutator");
 let P=I,k=0;do{k++;P=M(P,V)}while(!isI(P)&&k<=t.m);
 let Z=I;for(let i=0;i<t.r;i++)Z=M(Z,V);
 assert(k===t.m&&isI(M(U,Z)),"bad finite position");
 return [t.r,t.m];
}
for(const [w,mark] of Object.entries(tab)){
 const row=per(diskRibbon(w,mark.slots),mark);
 const {E,straddles,v,m,l}=row,src=i=>E[Math.abs(i)-1][i>0?0:1],dst=i=>E[Math.abs(i)-1][i>0?1:0];
 const anchors=mark.A.map(([A,p,q,a,b,z])=>{
   assert(A.every((c,j)=>dst(c)===src(A[(j+1)%A.length]))&&new Set(A.map(src)).size===A.length,"anchor not vertex-simple");
   const ar=A.map(i=>i>0?E[i-1][2]:bar[E[-1-i][2]]).join(""),ac=straddles.map(i=>A.reduce((z,j)=>z+(j===i?1:j===-i?-1:0),0));
   const d=det(v,m.V,l.V);
   assert(det(v,ac,l.V)===p*d&&det(v,m.V,ac)===q*d&&div(p,q)===1,"wrong actual anchor slope");
   const map={a,A:inv(a),b,B:inv(b)},actual=[...ar].map(x=>map[x]).join("");
   assert(cycEq(actual,z),"bad native anchor word");
   return {A,p,q,ar,actual:cyc(actual)};
 });
 const g=mark.G?.map(t=>verifyGroup(w,m.w,l.w,t));
 if(mark.range)for(let n=mark.range[0];n<=mark.range[1];n++)assert(g.some(([r,M])=>(n-r)%M===0),"uncovered slope "+n);
 console.log(JSON.stringify({w,cap:v,marks:m&&[m.w,l.w],anchors,range:mark.range,groupResidues:g}));
}
// Magnus computations for the two genuine rank-four surface bundle branches.
const rinv=w=>w.slice().reverse().map(j=>-j);
function rred(w){const a=[];for(const j of w){if(a.at(-1)===-j)a.pop();else a.push(j);}return a;}
function rsub(w,F){return rred(w.flatMap(j=>j>0?F[j-1]:rinv(F[-j-1])));}
function magnus(w){
 let h=0,a=[];for(const c of w){if(c==="b")h++;else if(c==="B")h--;else a.push([h,c==="a"?1:-1]);}
 assert(h===0,"Magnus character");let u=Math.min(...a.map(([h,k])=>h));return a.map(([h,k])=>k*(h-u+1));
}
assert(equals(magnus(tab.AAABaBabbbbaBaB.raw),[-3,-3,-3,4,5,1,2]),"bad pseudo-Anosov Magnus row");
assert(equals(magnus(tab.AABBAABaB.raw),[-3,-3,-1,2,3,4,-5]),"bad periodic Magnus row");
const F=[[2],[3],[4],[-3,-3,-1,2,3,4]],C=[-4,-3,-2,1,3,3,-4,-3,2,4,-3,-2,1,3,3,-4,-3,-1,2,2,4,-3,-2,1,3,3,-4,-2,-1,2,2,4,-3,-2,1,3,-2,-1,2,2,4,-3,-2,-1];
for(let i=1;i<=4;i++){let x=[i];for(let k=0;k<10;k++)x=rsub(x,F);
 assert(equals(x,rred([...C,i,...rinv(C)])),"bad exact periodic conjugator");
}
console.log("Magnus recurrences checked; exact tenth-power inner conjugator.");
