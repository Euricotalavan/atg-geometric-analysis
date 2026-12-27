// Exact integral Fox-chain replay for the first Eisenstein variation.
// Self-contained; run `node` on this file. No topology is assumed from enumeration.
"use strict";
const IdW = [null,[1],[2],[3],[4],[5]];
const W = (...words) => words.flat();
const inv = w => w.slice().reverse().map(x => -x);
const comm = (a,b) => W(a,b,inv(a),inv(b));
const conj = (a,b) => W(a,b,inv(a));
const red = w => {const out=[]; for(const x of w) {
  if(out.at(-1)===-x)out.pop();else out.push(x);}return out;};
const im = (f,w) => red(w.flatMap(x=>x>0?f[x]:inv(f[-x])));
const cmp = (f,g) => [null,...g.slice(1).map(w=>im(f,w))];
const eq = (a,b) => JSON.stringify(a)===JSON.stringify(b);
const mk = data => [null,...IdW.slice(1).map((w,i)=>data[i+1]??w)];
const twists = (a,b) => {
  const u=conj([b],[a]);
  const f=mk({[b]:[-5,b],5:conj(W([-5],u),[5])});
  const g=mk({[b]:W(conj(inv(u),[5]),[b]),5:conj(inv(u),[5])});
  const h=mk({[a]:[-b],[b]:u});
  const j=mk({[a]:conj([a],[b]),[b]:[-a]});
  return [f,g,cmp(h,cmp(f,j)),cmp(h,cmp(g,j))];
};
const k2=comm([3],[4]);
const change=mk({5:conj(k2,[5])}), changeInv=mk({5:conj(inv(k2),[5])});
const maps=[...twists(1,2).map(f=>cmp(change,cmp(f,changeInv))),...twists(3,4)];
const boundary=W(comm([1],[2]),comm([3],[4]),[5]);
for(let i=0;i<8;i++) {
  if(!eq(cmp(maps[i],maps[i^1]),IdW))throw Error("bad inverse "+i);
  if(!eq(im(maps[i],boundary),boundary))throw Error("bad outer boundary "+i);
  for(let a=1;a<5;a++)
    if(!eq(red(maps[i][a].filter(x=>Math.abs(x)!==5)),[a]))
      throw Error("not a push after puncture filling "+i+" "+a);
}
// Eisenstein integers a+bζ, ζ²=−1−ζ. Exact BigInt throughout.
const Z=[0n,0n], I=[1n,0n], z=[0n,1n], z2=[-1n,-1n];
const add=([a,b],[c,d])=>[a+c,b+d];
const neg=([a,b])=>[-a,-b];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const cp=x=>x.map(y=>y);
const same=([a,b],[c,d])=>a===c&&b===d;
const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?I:Z));
const matmul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((t,x,k)=>add(t,mul(x,b[k][j])),Z)));
const det=a=>a.length===0?I:a.length===1?a[0][0]:a[0].reduce((t,x,j)=>{
  const q=mul(x,det(a.slice(1).map(row=>row.filter((_,k)=>k!==j))));
  return add(t,j%2?neg(q):q);
},Z);
function evalf(f,c) {
  const J=Array.from({length:5},()=>Array(5).fill(null).map(()=>cp(Z)));
  const cnew=[];
  for(let j=0;j<5;j++) {
    let p=I;
    for(const x of f[j+1]) {
      const i=Math.abs(x)-1, cx=c[i];
      if(x>0) {
        J[i][j]=add(J[i][j],p);
        p=mul(p,cx);
      } else {
        p=mul(p,mul(cx,cx));  // each character value has order dividing three
        J[i][j]=add(J[i][j],neg(p));
      }
    }
    cnew.push(p);
  }
  return [J,cnew];
}
const mod3=x=>((x%3)+3)%3;
const vals=[I,z,z2];
function check(word) {
  let c=[I,I,I,I,z],J=id(5),area=0;
  const sums=[0,0,0,0];
  for(const i of word) {
    const k=i>>1,s=i%2?-1:1;
    area+=k%2?s*sums[k-1]:-s*sums[k+1];
    sums[k]+=s;
    const [A,cnew]=evalf(maps[i],c);
    J=matmul(J,A); c=cnew;
  }
  const character=c.every((x,i)=>same(x,i===4?z:I));
  const compatible=sums.every(t=>mod3(t)===0);
  if(character!==compatible)throw Error("character criterion mismatch");
  if(!compatible)return false;
  if(!same(J[4][4],I)||J[4].slice(0,4).some(x=>!same(x,Z)))throw Error("branch-coordinate row mismatch");
  const dh=det(J.slice(0,4).map(row=>row.slice(0,4)));
  if(!same(dh,vals[mod3(area)]))throw Error("area mismatch");
  return true;
}

const mod = n => Number(((n % 3n)+3n)%3n);
const invword = w => w.slice().reverse().map(i=>i^1);
const commword = (a,b) => [...a,...b,...invword(a),...invword(b)];
const Tvec = [[1,0,0,0],[0,-1,0,0],[0,0,1,0],[0,0,0,-1]];
const om = (u,v)=>u[0]*v[1]-u[1]*v[0]+u[2]*v[3]-u[3]*v[2];
const basis=(j,n)=>Array.from({length:n},(_,i)=>i===j?1:0);
const modN=n=>((n%3)+3)%3;
function audit(word) {
 let J=id(5),c=[I,I,I,I,z]; const sums=[0,0,0,0], w=Array.from({length:4},()=>Array(4).fill(0));
 for(const l of word){
   const j=l>>1,e=l%2?-1:1;
   for(let i=0;i<j;i++)w[i][j]+=e*sums[i];
   sums[j]+=e;
   const [M,cn]=evalf(maps[l],c);J=matmul(J,M);c=cn;
 }
 if(sums.some(x=>x!==0))throw Error("not a word in Γ2");
 if(!c.every((x,i)=>same(x,i===4?z:I)))throw Error("character not preserved");
 for(let i=0;i<4;i++){
  if(mod(J[i][4][1])!==0)throw Error("terminal column first-order defect");
  for(let j=0;j<4;j++){
   if(mod(J[i][j][0]+J[i][j][1])!==(i===j?1:0))throw Error("not identity constant");
   const y=basis(j,4);
   let expected=0;
   for(let k=0;k<4;k++)for(let l=k+1;l<4;l++){
     const u=Tvec[k],v=Tvec[l];
     expected-=w[k][l]*(om(y,v)*u[i]-om(y,u)*v[i]);
   }
   if(mod(J[i][j][1])!==modN(expected))throw Error("first-order exterior-square mismatch");
 }
 }
}
let commutators=0, conjugates=0;
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const p=commword([2*i],[2*j]);
 audit(p);commutators++;
 for(let k=0;k<8;k++) {
   audit([k,...p,k^1]);conjugates++;
 }
}
let seed2=0x32afd11;
const rnd=()=>{seed2^=seed2<<13;seed2^=seed2>>>17;seed2^=seed2<<5;return seed2>>>0;};
let balanced=0;
for(let k=0;k<1024;k++){
 const w=Array.from({length:5+rnd()%31},()=>rnd()%8);
 const counts=[0,0,0,0];
 for(const l of w)counts[l>>1]+=l%2?-1:1;
 for(let i=0;i<4;i++)for(let r=0;r<Math.abs(counts[i]);r++)w.push(2*i+(counts[i]>0?1:0));
 audit(w);balanced++;
}
console.log(JSON.stringify({exact_basis_commutators:commutators,conjugated_basis_commutators:conjugates,
                             deterministic_integrally_balanced:balanced}));
