
const bar={a:"A",A:"a",b:"B",B:"b"};
const inv=s=>[...s].reverse().map(x=>bar[x]).join("");
function red(w){const r=[];for(const x of w){if(r.at(-1)===bar[x])r.pop();else r.push(x)}return r.join("")}
function cyc(w){let v=red(w);while(v.length&&v[0]===bar[v.at(-1)])v=v.slice(1,-1);return v;}
function perm(L,i,fn){if(i===L.length){fn(L);return}for(let j=i;j<L.length;j++){[L[i],L[j]]=[L[j],L[i]];perm(L,i+1,fn);[L[i],L[j]]=[L[j],L[i]];}}
function enumerate(w,doIt){let N=w.length;let L={a:[],b:[]},rot=[],tau=[],lower=[],labels=[];[...w].forEach((x,i)=>{
 let left=(2*i+2*N-1)%(2*N),right=2*i,s=x.toLowerCase(),p=x===s?left:right,q=x===s?right:left;
 L[s].push(p);tau[p]=q;tau[q]=p;lower[p]=true;lower[q]=false;labels[p]=s;labels[q]=bar[s];
});
function link(a){for(let i=0;i<a.length;i++){let o=a[i],p=a[(i+1)%a.length];rot[o]=p;rot[tau[p]]=tau[o];}}
perm(L.a,1,a=>{link(a);perm(L.b,1,b=>{link(b);let F=[],n=0;for(let x=0;x<2*N;x++)if(F[x]===undefined){let y=x;do{F[y]=n;y=rot[y^1];}while(y!==x);n++;}
 if(n===N-2)doIt({w,N,L,rot:rot.slice(),tau,lower,F,n,a:a.slice(),b:b.slice(),labels});
})});}
const div=(x,y)=>y?div(y,x%y):Math.abs(x);const gcd=v=>v.reduce(div,0);const det=(x,y,z)=>x[0]*(y[1]*z[2]-y[2]*z[1])-x[1]*(y[0]*z[2]-y[2]*z[0])+x[2]*(y[0]*z[1]-y[1]*z[0]);
const sum=(w,x)=>[...w].filter(c=>c===x).length-[...w].filter(c=>c===bar[x]).length;
function per(o){let {w,N,L,rot,tau,lower,F,n,labels}=o;
 const id=[],E=[],prev=[];rot.forEach((q,p)=>{prev[q]=p;if(lower[p]){let i=E.length+1,other=tau[q];E.push([F[q],F[tau[p]],labels[p]]);id[p]=i;id[other]=-i;}});
 const W=[],T=new Set();W[0]="";for(let t=0;t<n;t++)for(let i=0;i<E.length;i++){let [u,v,c]=E[i];if(W[u]!==undefined&&W[v]===undefined){W[v]=red(W[u]+c);T.add(i+1);}else if(W[v]!==undefined&&W[u]===undefined){W[u]=red(W[v]+bar[c]);T.add(i+1);}}
 let loops=[],straddles=[];for(let i=0;i<E.length;i++)if(!T.has(i+1)){let [u,v,c]=E[i];loops.push(red(W[u]+c+inv(W[v])));straddles.push(i+1);} 
 const s1=[],s2=[];
 for(let j=0;j<N;j++){let terminal=(2*j+2*N-1)%(2*N);s1.push(id[terminal]);s2.push(id[prev[terminal]]);}
 const src=i=>E[Math.abs(i)-1][i>0?0:1],dst=i=>E[Math.abs(i)-1][i>0?1:0];for(const ss of [s1,s2])for(let j=0;j<ss.length;j++)if(dst(ss[j])!==src(ss[(j+1)%ss.length]))throw Error("corner walk not continuous");const wa=S=>S.map(i=>i>0?E[i-1][2]:bar[E[-1-i][2]]).join("");if(wa(s1)!==w||wa(s2)!==w)throw Error("wrong boundary reading");
 const bvec=S=>straddles.map(i=>S.reduce((a,x)=>x===i?a+1:x===-i?a-1:a,0));
 const v=bvec(s1),v2=bvec(s2);if(gcd(v)!==1||v.some((x,i)=>x!==v2[i]))throw Error("wrong cap classes");
 let a=sum(w,"a"),b=sum(w,"b");if(div(a,b)!==1)throw Error("wrong abel");const chi=s=>b*sum(s,"a")-a*sum(s,"b");let ch=loops.map(chi);
 // enumerate actual pair of generators after cap by integer determinant, choose short representative words.
 let N0=4,vs=[];for(let a=-N0;a<=N0;a++)for(let b=-N0;b<=N0;b++)for(let c=-N0;c<=N0;c++){
  const V=[a,b,c],e=V.reduce((s,x,i)=>s+x*ch[i],0);if(e===0||e===1){
   let word=V.map((t,i)=>(t>0?loops[i]:inv(loops[i])).repeat(Math.abs(t))).join("");vs.push({V,e,w:cyc(word),based:red(word)});
  }
 }
 vs.sort((a,b)=>a.w.length-b.w.length||a.w.localeCompare(b.w));let ans=null;
 for(let m of vs)if(m.e===1){for(let l of vs)if(l.e===0&&Math.abs(det(v,m.V,l.V))===1){ans={m,l};break;}if(ans)break;}
 return {w,slots:o.a.join(".")+"|"+o.b.join("."),loops,straddles,v,ch,...ans,E};
}

const witnesses={"AAABabbbaB":[{"n":5,"r":4,"m":5,"a":[0,1,3,4,2],"b":[1,2,4,0,3]},{"n":5,"r":1,"m":3,"a":[1,2,3,4,0],"b":[1,4,0,2,3]},{"n":6,"r":2,"m":4,"a":[0,2,3,4,5,1],"b":[1,2,3,5,4,0]},{"n":7,"r":0,"m":3,"a":[0,2,1,4,5,6,3],"b":[3,1,4,2,0,6,5]}],"AAABBabbbaBB":[{"n":6,"r":1,"m":3,"a":[1,0,3,4,5,2],"b":[0,2,5,1,3,4]},{"n":7,"r":1,"m":4,"a":[0,2,1,4,5,6,3],"b":[1,3,2,5,0,4,6]},{"n":7,"r":2,"m":4,"a":[0,2,3,1,5,6,4],"b":[1,3,4,5,0,6,2]},{"n":5,"r":1,"m":5,"a":[0,2,1,4,3],"b":[1,3,4,2,0]},{"n":7,"r":0,"m":7,"a":[0,1,3,4,5,6,2],"b":[1,2,5,6,0,3,4]},{"n":7,"r":1,"m":7,"a":[0,2,1,4,5,6,3],"b":[1,3,6,2,4,5,0]},{"p":17,"r":3,"m":9,"a":[0,1,16,3],"b":[0,3,11,10]},{"p":13,"r":5,"m":6,"a":[0,1,12,2],"b":[1,0,7,1]}]};
const mats=(p,A,B)=>[(A[0]*B[0]+A[1]*B[2])%p,(A[0]*B[1]+A[1]*B[3])%p,(A[2]*B[0]+A[3]*B[2])%p,(A[2]*B[1]+A[3]*B[3])%p];
const equals=(x,y)=>x.length===y.length&&x.every((z,i)=>z===y[i]);
const perms=(a,b)=>a.map(x=>b[x]);
function det2(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
const z3="AAABabbbaB",z4="AAABBabbbaBB";
const anchors={[z3]:[1,5,6,-9,4,3,2],[z4]:[6,7,8,9,5,4,3,-11,-12]};
const bounds={[z3]:[-1,2],[z4]:[-10,10]};
function assert(b,s){if(!b)throw Error(s);}
for(const w of [z3,z4]){
  const rows=[];enumerate(w,o=>rows.push(per(o)));
  assert(rows.length===2,"unexpected orientation count");
  const a0=rows[0],rev=a=>[a[0],...a.slice(1).reverse()].join(".");
  assert(a0.slots.split("|").map(a=>rev(a.split("."))).join("|")===rows[1].slots,"not mirror");
  const E=a0.E,A=anchors[w],src=i=>E[Math.abs(i)-1][i>0?0:1],dst=i=>E[Math.abs(i)-1][i>0?1:0];
  assert(A.every((i,j)=>dst(i)===src(A[(j+1)%A.length]))&&new Set(A.map(src)).size===A.length,"anchor not vertex-simple");
  const ar=A.map(i=>i>0?E[i-1][2]:bar[E[-1-i][2]]).join(""),ac=a0.straddles.map(i=>A.reduce((z,j)=>z+(j===i?1:j===-i?-1:0),0));
  const d=det2(a0.v,a0.m.V,a0.l.V),p=det2(a0.v,ac,a0.l.V)/d,q=det2(a0.v,a0.m.V,ac)/d;
  assert(Math.abs(d)===1&&((w===z3&&p===5&&q===2)||(w===z4&&p===1&&q===0)),"wrong marked slope");
  const nv=[...ar].map(x=>w===z3?({a:"a",A:"A",b:"ab",B:"BA"})[x]:({a:"bba",A:"ABB",b:"b",B:"B"})[x]).join("");
  const cyclicIncludes=(s,t)=>{s=cyc(s);return [cyc(t),cyc(inv(t))].some(q=>q.length===s.length&&(s+s).includes(q));};
  assert(cyclicIncludes(nv,w===z3?"aaaaabb":"aabbbbbbb"),"anchor not Seifert word");
  const verified=witnesses[w].map(t=>{
    let M,I,isI,neg;
    if(t.p){const p=t.p;M=(a,b)=>mats(p,a,b);I=[1,0,0,1];
      isI=a=>equals(a,I)||equals(a,[p-1,0,0,p-1]);
      neg=a=>[a[3],(p-a[1])%p,(p-a[2])%p,a[0]];
      for(const a of [t.a,t.b])assert((a[0]*a[3]-a[1]*a[2]+p*p)%p===1,"not SL2");
    }else{M=perms;I=Array.from({length:t.n},(_,i)=>i);isI=a=>equals(a,I);
      neg=a=>I.map(i=>a.indexOf(i));
      for(const a of [t.a,t.b])assert(a.every(x=>I.includes(x))&&new Set(a).size===I.length,"not a permutation");
    }
    const d={a:t.a,A:neg(t.a),b:t.b,B:neg(t.b)}, image=w=>[...w].reduce((a,x)=>M(a,d[x]),I);
    assert(isI(image(w))&&!isI(image("abAB")),"bad nonabelian quotient");
    const U=image(a0.m.based),V=image(a0.l.based);
    assert(isI(M(M(M(U,V),neg(U)),neg(V))),"images do not commute");
    let P=I,k=0;do{k++;P=M(P,V)}while(!isI(P)&&k<=t.m);
    let Z=I;for(let i=0;i<t.r;i++)Z=M(Z,V);
    assert(k===t.m&&isI(M(U,Z)),"bad residue");
    return [t.r,t.m];
  });
  const [f,l]=bounds[w];for(let i=f;i<=l;i++)assert(verified.some(([r,m])=>(i-r)%m===0),"uncovered slope "+i);
  console.log(JSON.stringify({w,ribbon:a0.slots,cap:a0.v,chi:a0.ch,edgeWords:a0.loops,mu:a0.m,lambda:a0.l,anchor:{A,ar,p,q},verified,interval:[f,l]}));
}
