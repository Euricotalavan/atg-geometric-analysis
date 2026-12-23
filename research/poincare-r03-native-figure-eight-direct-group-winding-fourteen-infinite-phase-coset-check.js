const data=[["llrr",-1,-1,-1,11,[[0,1,10,0],[0,2,5,0],[5,5,9,7],[5,7,6,2]]],["llrr",-1,-1,1,11,[[0,1,10,5],[1,2,2,5],[1,0,0,1],[1,10,1,0]]],["llrr",-1,1,-1,11,[[0,1,10,1],[1,4,4,6],[1,0,0,1],[3,10,8,5]]],["llrr",-1,1,1,11,[[0,1,10,5],[1,2,2,5],[1,0,0,1],[1,10,1,0]]],["llrr",1,-1,-1,11,[[0,1,10,5],[0,1,10,8],[0,2,5,10],[0,2,5,10]]],["llrr",1,-1,1,11,[[0,1,10,1],[1,3,5,5],[2,3,0,6],[2,3,0,6]]],["llrr",1,1,-1,11,[[0,1,10,5],[0,1,10,8],[0,2,5,10],[0,2,5,10]]],["llrr",1,1,1,11,[[0,1,10,0],[1,1,1,2],[5,6,7,2],[5,7,6,2]]],["llrrLrLrLr",-1,-1,-1,11,[[0,1,10,0],[0,2,5,0],[5,7,8,7],[5,1,9,2]]],["llrrLrLrLr",-1,-1,1,11,[[0,1,10,5],[1,2,2,5],[1,0,0,1],[3,4,1,9]]],["llrrLrLrLr",-1,1,-1,11,[[0,1,10,1],[1,4,4,6],[1,0,0,1],[0,4,8,8]]],["llrrLrLrLr",-1,1,1,11,[[0,1,10,5],[1,2,2,5],[1,0,0,1],[3,4,1,9]]],["llrrLrLrLr",1,-1,-1,11,[[0,1,10,5],[0,1,10,8],[4,6,2,6],[4,6,2,6]]],["llrrLrLrLr",1,-1,1,11,[[0,1,10,1],[1,3,5,5],[2,1,1,1],[2,1,1,1]]],["llrrLrLrLr",1,1,-1,11,[[0,1,10,5],[0,1,10,8],[4,6,2,6],[4,6,2,6]]],["llrrLrLrLr",1,1,1,11,[[0,1,10,0],[1,1,1,2],[2,1,9,5],[5,6,7,2]]],["llrrI",-1,-1,-1,11,[[0,1,10,5],[0,1,10,8],[1,0,0,1],[1,2,5,0]]],["llrrI",-1,-1,1,11,[[0,1,10,1],[1,3,5,5],[1,0,0,1],[5,3,0,9]]],["llrrI",-1,1,-1,11,[[0,1,10,5],[0,1,10,8],[1,0,0,1],[1,2,5,0]]],["llrrI",-1,1,1,11,[[0,1,10,0],[1,1,1,2],[5,9,5,7],[2,4,5,5]]],["llrrI",1,-1,-1,11,[[0,1,10,0],[0,2,5,0],[2,5,4,5],[2,4,5,5]]],["llrrI",1,-1,1,11,[[0,1,10,5],[1,2,2,5],[0,1,10,1],[0,1,10,1]]],["llrrI",1,1,-1,11,[[0,1,10,1],[1,4,4,6],[5,1,3,3],[5,1,3,3]]],["llrrI",1,1,1,11,[[0,1,10,5],[1,2,2,5],[0,1,10,1],[0,1,10,1]]],["llrrLrLrLrI",-1,-1,-1,11,[[0,1,10,5],[0,1,10,8],[1,0,0,1],[5,6,2,7]]],["llrrLrLrLrI",-1,-1,1,11,[[0,1,10,1],[1,3,5,5],[1,0,0,1],[1,10,10,2]]],["llrrLrLrLrI",-1,1,-1,11,[[0,1,10,5],[0,1,10,8],[1,0,0,1],[5,6,2,7]]],["llrrLrLrLrI",-1,1,1,11,[[0,1,10,0],[1,1,1,2],[5,5,9,7],[2,5,4,5]]],["llrrLrLrLrI",1,-1,-1,11,[[0,1,10,0],[0,2,5,0],[2,4,5,5],[2,1,9,5]]],["llrrLrLrLrI",1,-1,1,11,[[0,1,10,5],[1,2,2,5],[2,4,1,8],[2,4,1,8]]],["llrrLrLrLrI",1,1,-1,11,[[0,1,10,1],[1,4,4,6],[3,4,8,0],[3,4,8,0]]],["llrrLrLrLrI",1,1,1,11,[[0,1,10,5],[1,2,2,5],[2,4,1,8],[2,4,1,8]]]];

const p=11,q=14,one=[1,0,0,1], mod=s=>(s%p+p)%p;
function yes(b){if(!b)throw Error("bad exact receipt");}
function mul([a,b,c,d],[e,f,g,h]){return [a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h].map(mod);}
function inv([a,b,c,d]){return [d,mod(-b),mod(-c),a];}
function pow(x,n){if(n<0)return pow(inv(x),-n);let z=one;while(n){if(n%2)z=mul(z,x);x=mul(x,x);n>>=1;}return z;}
function conj(x,y){return mul(mul(x,y),inv(x));}
function rim(x,t){return mul(conj(t,inv(x)),x);}
function eq(x,y){return x.every((a,i)=>a===y[i])||x.every((a,i)=>mod(-a)===y[i]);}
function det([a,b,c,d]){return mod(a*d-b*c);}
function move([x,t],s){
 switch(s){
  case"L":return [x,mul(t,x)];case"l":return [x,mul(t,inv(x))];
  case"R":return [mul(t,x),t];case"r":return [mul(inv(t),x),t];
  case"I":return [conj(t,x),inv(t)];
 }
}
function basis(word){let x=[1,0],y=[0,1];const sum=(a,b,s)=>[a[0]+s*b[0],a[1]+s*b[1]];for(const c of word){
 if(c==="L"||c==="l")y=sum(y,x,c==="L"?1:-1);
 else if(c==="R"||c==="r")x=sum(x,y,c==="R"?1:-1);
 else if(c==="I")y=y.map(a=>-a);
 else throw Error("invalid phase");
}return [x,y];}
const phases=["llrr","llrrLrLrLr","llrrI","llrrLrLrLrI"], seen=new Set;
for(const [phase,k,n,tau,field,[P,Q,A,J0]] of data){
 yes(field===11&&phases.includes(phase)&&[k,n,tau].every(e=>e===1||e===-1));
 yes([P,Q,A,J0].every(a=>a.every(x=>0<=x&&x<11)&&det(a)===1));
 const id=[phase,k,n,tau].join(",");yes(!seen.has(id));seen.add(id);
 const v=rim(P,Q),C=pow(v,-4*q*n);
 let g=[P,Q], h=(tau===1)?[mul(inv(Q),P),mul(mul(Q,inv(P)),Q)]:[mul(mul(Q,P),P),mul(Q,P)];
 h=h.map(y=>conj(C,y));
 for(const s of phase){g=move(g,s);h=move(h,s);}
 const [x,t]=g,[xp,tp]=h,V=rim(x,t);
 const J=mul(conj(A,tp),inv(t)), W=mul(pow(J,k*q),x);
 yes(!eq(V,one)&&!eq(J,one)&&eq(J,J0));
 yes(eq(conj(A,xp),x)&&eq(pow(W,2),A)&&eq(mul(pow(W,2),pow(mul(W,inv(V)),-2)),J));
 const [u,vv]=basis(phase), sx=phase.includes("Lr")?-1:1, sy=phase.endsWith("I")?-sx:sx;
 yes(u[0]===5*sx&&u[1]===-2*sx&&vv[0]===-2*sy&&vv[1]===1*sy);
}
yes(seen.size===32);
console.log(JSON.stringify({q,p,receiptCount:seen.size,nontrivialJ:32,phases,basis:basis(phases[0]),period:660,primitiveFamily:"(5-1320j,-2+660j)",signedNorm:"31-25(660j)+5(660j)^2"}));