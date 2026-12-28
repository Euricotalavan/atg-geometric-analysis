
const red=w=>{let z=[];for(let x of w)z.at(-1)===-x?z.pop():z.push(x);return z},
neg=w=>w.slice().reverse().map(x=>-x),id=()=>({p:[0,1,2],v:[[],[],[]]});
const mul=(x,y)=>({p:x.p.map(i=>y.p[i]),v:x.v.map((a,i)=>red(a.concat(y.v[x.p[i]])))});
const inv=x=>{let y=id();for(let i=0;i<3;i++){let j=x.p[i];y.p[j]=i;y.v[j]=neg(x.v[i])}return y};
const A={p:[1,0,2],v:[[],[1],[]]},B={p:[0,2,1],v:[[],[],[2]]},Cd={p:[2,1,0],v:[[3],[],[4]]},Cs={p:[1,0,2],v:[[3],[4],[]]};
const U=[1,1,1],V=[2,2,2],word=[...U,...V,...U,...neg([...V,...U,...V])];
function ev(C){const m0=[A,B,C];let M=m0.slice(),R=m0.map(id),lab=[0,1,2];for(let s of word){let i=Math.abs(s)-1,j=i+1,a=M[i],b=M[j],r=R[i],t=R[j];if(s>0){M[i]=mul(mul(a,b),inv(a));M[j]=a;R[i]=mul(a,t);R[j]=r;}else{M[i]=b;M[j]=mul(mul(inv(b),a),b);R[i]=t;R[j]=mul(inv(b),r);} [lab[i],lab[j]]=[lab[j],lab[i]];}const S=m0.map(x=>x.p.findIndex((z,i)=>z===i)),sing=R.map((r,i)=>neg(r.v[S[i]]));return {lab,M,R,S,sing,lengths:sing.map(x=>x.length)}}
console.log(JSON.stringify({word,distinct:ev(Cd),same:ev(Cs)}));