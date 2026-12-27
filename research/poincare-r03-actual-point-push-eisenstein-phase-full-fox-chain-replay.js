// Exact Eisenstein Fox-chain replay for the genuine point-push phase register.
// Run with node <this file>. This only verifies the algebraic calculation:
// the topological realization and marking are proved in the accompanying note.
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
let all=0, compatible=0;
for(let n=0;n<=5;n++){
  const lim=8**n;
  for(let i=0;i<lim;i++){
    const w=[];let j=i;
    for(let k=0;k<n;k++){w.push(j%8);j=Math.floor(j/8);}
    all++; if(check(w))compatible++;
  }
}
let seed=0x51ab9e1;
const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;};
let random=0;
for(let i=0;i<512;i++){
  const w=Array.from({length:12+rand()%37},()=>rand()%8);
  const counts=[0,0,0,0];
  for(const j of w)counts[j>>1]+=j%2?-1:1;
  for(let a=0;a<4;a++){const q=mod3(counts[a]);if(q===1)w.push(2*a+1);if(q===2)w.push(2*a);}
  if(!check(w))throw Error("generated correction failed");
  random++;
}
for(const w of [[0,2,1,3],[2,0,3,1],[4,6,5,7],[6,4,7,5]]) {
  if(!check(w))throw Error("commutator check failed");
}
console.log(JSON.stringify({exhaustive_words:all,exhaustive_compatible:compatible,
                           corrected_long_words:random,explicit_commutators:4}));
