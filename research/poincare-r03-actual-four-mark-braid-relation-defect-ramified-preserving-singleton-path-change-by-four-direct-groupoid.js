// Exact actual four-puncture half-twist braid-relation defect, direct R-only groupoid.
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),assert=x=>{if(!x)throw Error("assert")};
const free=w=>{let z=[];for(let x of w)z.at(-1)===-x?z.pop():z.push(x);return z};
const wi=w=>w.slice().reverse().map(x=>-x),idm=()=>({p:[0,1,2],v:[[],[],[]]});
const mul=(a,b)=>({p:a.p.map(s=>b.p[s]),v:a.v.map((w,s)=>free(w.concat(b.v[a.p[s]])))});
const inverse=a=>{let z=idm();for(let s=0;s<3;s++){z.p[a.p[s]]=s;z.v[a.p[s]]=wi(a.v[s])}return z};
const prod=(...a)=>a.reduce(mul,idm()),A={p:[1,0,2],v:[[],[1],[]]},Y={p:[0,2,1],v:[[],[],[2]]};
const M0=[inverse(A),A,Y,inverse(Y)];
const T=[1],V=[2,2,2],word=[...T,...V,...T,...wi([...V,...T,...V])];
let M=M0.slice(),R=M0.map(idm),lab=[0,1,2,3];
for(let g of word){let i=Math.abs(g)-1,j=i+1,a=M[i],b=M[j],r=R[i],s=R[j];if(g>0){
 M[i]=prod(a,b,inverse(a));M[j]=a;R[i]=mul(a,s);R[j]=r;
}else{
 M[i]=b;M[j]=prod(inverse(b),a,b);R[i]=s;R[j]=mul(inverse(b),r);
}
[lab[i],lab[j]]=[lab[j],lab[i]];
for(let k=0;k<4;k++)assert(same(M[k],prod(R[k],M0[lab[k]],inverse(R[k]))));
}
assert(same(lab,[0,1,2,3]));assert(same(M.map(x=>x.p),M0.map(x=>x.p)));
const P=[mul(inverse(R[1]),R[0]),mul(inverse(R[3]),R[2])],abc=w=>[1,2].map(x=>w.reduce((n,y)=>n+(x===y)-(x===-y),0)),sing=[P[0].v[2],P[1].v[0]];
assert(same(P.map(x=>x.p),[[0,1,2],[0,1,2]]));assert(same(sing.map(abc),[[0,2],[-2,0]]));
console.log(JSON.stringify({word,lab,access:R,punctures:M,bridge:P,singleton:sing,abelian:sing.map(abc)}));