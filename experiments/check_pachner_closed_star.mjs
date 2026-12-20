import assert from "node:assert/strict";
const faces = xs => xs.map((_,i)=>xs.filter((_,j)=>j!==i));
const A=faces([0,1,2,3,4]);
const f=[0,1,2], E=[3,4], w=5;
const subset=(t,s)=>t.every(x=>s.includes(x));
const canon=xs=>xs.slice().sort((a,b)=>a-b);
const key=xs=>canon(xs).join("");
const star=(K,t)=>K.filter(s=>subset(t,s)).map(key).sort();
const edgeSub=(K,edge,newV)=>K.flatMap(s=>subset(edge,s)?edge.map(v=>canon(s.map(x=>x===v?newV:x))):[s]);
const B=edgeSub(A,E,w);
assert.deepEqual(star(A,f),["0123","0124"]);
assert.deepEqual(star(B,f),star(A,f));
const proposed=(K,t)=>{
  const s=K.filter(q=>subset(t,q));
  assert.equal(s.length,2);
  const ends=s.map(q=>q.find(v=>!t.includes(v)));
  if(K.some(q=>subset(ends,q)))return null;
  return K.filter(q=>!subset(t,q)).concat(faces(t).map(e=>canon([...e,...ends])));
};
assert.equal(proposed(A,f),null);
const next=proposed(B,f);
assert.ok(next);
const bd=(K,t)=>K.filter(q=>subset(t,q)).length;
const ridges=[...new Map(next.flatMap(faces).map(f=>[key(f),f])).values()];
assert.ok(ridges.every(t=>bd(next,t)===2));
const links=(K,t)=>K.filter(q=>subset(t,q)).map(q=>q.filter(x=>!t.includes(x)));
assert.deepEqual(links(next,E).map(key).sort(),["01","02","12"]);
console.log(JSON.stringify({A:A.map(key).sort(),B:B.map(key).sort(),star:star(B,f),after:next.map(key).sort(),newEdgeLink:links(next,E).map(key).sort()}));

// Stronger pair: common subdivisions raise degrees of 34 and 35 to four,
// then split exactly one of those edges. Both alternatives use the same labels.
const tetSub=(K,t,newV)=>K.filter(q=>key(q)!==key(t)).concat(faces(t).map(e=>canon([...e,newV])));
const seed=tetSub(tetSub(A,[0,1,3,4],5),[0,1,3,5],6);
const other=[3,5];
assert.equal(star(seed,E).length,4);
assert.equal(star(seed,other).length,4);
const C=edgeSub(seed,other,7),D=edgeSub(seed,E,7);
const dims=K=>{
  let cur=K; const list=[];
  for(let i=0;i<=3;i++){
    const kv=new Map(cur.map(x=>[key(x),x])); list.unshift(kv.size);
    cur=[...kv.values()].flatMap(faces);
  }
  return list;
};
assert.deepEqual(dims(C),dims(D));
assert.deepEqual(star(C,f),star(D,f));
assert.equal(proposed(C,f),null);
assert.ok(proposed(D,f));
console.log(JSON.stringify({C:C.map(key).sort(),D:D.map(key).sort(),fVector:dims(C),closedStar:star(D,f)}));
