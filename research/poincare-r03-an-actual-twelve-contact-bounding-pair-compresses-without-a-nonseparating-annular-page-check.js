/* Hand-sized replay of the marked twelve-contact countercontrol.
   Run node <file>. This checks the single explicit witness, not a roster. */
"use strict";
const C=[0,3,8,1,10,5,6,9,2,7,4,11], n=C.length, letters="abcdef";
const assert=(x,m)=>{if(!x) throw Error(m);};
const equal=(x,y,m)=>assert(JSON.stringify(x)===JSON.stringify(y),m);
const inv=x=>x===x.toUpperCase()?x.toLowerCase():x.toUpperCase();
const inverse=w=>[...w].reverse().map(inv).join("");
function reduce(w){const a=[];for(const c of w)if(inv(c)===a.at(-1))a.pop();else a.push(c);return a.join("");}
const interval=(x,y)=>[Math.min(x,y),Math.max(x,y)].join("-");
function faces(plus) {
  const rot=Object.fromEntries(C.map((x,i)=>[x,C[(i+(plus?1:n-1))%n]]));
  const pair=i=>plus?(i%2?i-1:i+1):(i%2?(i+1)%n:(i+n-1)%n);
  const face=[], remaining=new Set(Array.from({length:n},(_,i)=>i));
  while(remaining.size) {
    let i=[...remaining][0],w="",I=[];
    while(remaining.has(i)) {
      remaining.delete(i);
      const j=plus?Math.floor(i/2):Math.floor(((i+n-1)%n)/2);
      w+=((i%2===0)===plus?letters[j]:inv(letters[j]));
      const t=pair(i); i=rot[t]; I.push(interval(t,i));
    }
    face.push({w,I});
  }
  return face;
}
const P=faces(true), Q=faces(false);
equal(P.map(f=>f.w),["af","ABDE","be","cd","CF"],"plus physical face words");
equal(Q.map(f=>f.w),["FB","ae","AD","bd","c","CE","f"],"minus physical face words");
const marks=C.map((x,i)=>{
  const k=interval(x,C[(i+1)%n]),p=P.flatMap((f,j)=>f.I.includes(k)?[j]:[]),
        q=Q.flatMap((f,j)=>f.I.includes(k)?[j]:[]);
  assert(p.length===1&&q.length===1,"unique actual gap on each side");
  return [p[0],q[0]];
});
equal(marks,[[1,0],[2,3],[1,2],[0,1],[4,5],[3,4],[1,5],[2,1],[1,2],[3,3],[4,0],[0,6]],"physical old gap incidences");
const xp=["Y","X","Y","y","x","y"],qm=["s","s","s","S","S","S"];
const sub=(w,m)=>reduce([...w].map(c=>c===c.toLowerCase()?m[letters.indexOf(c)]:inverse(m[letters.indexOf(inv(c))])).join(""));
equal(P.map(f=>sub(f.w,xp)),["","yxYX","","",""],"signed plus disk eliminations and true outer word");
equal(Q.map(f=>sub(f.w,qm)),["","","","","s","","S"],"signed minus disk eliminations and the two native rims");
const mixed=xp.map((x,i)=>x+qm[i]).join("");
const z="YsXsY";
equal(reduce(z+"s"+inverse(z)+"S"),mixed,"literal commutator in mixed page factors");
const edge=(x,y)=>[x,y].sort().join(":");
function edges(w) {
  assert(w.length>0 && reduce(w)===w && inv(w[0])!==w.at(-1),"cyclically reduced input");
  return [...new Set([...w].map((x,i)=>edge(x,inv(w[(i+1)%w.length]))))].sort();
}
const mixedEdges=edges("zuvUVZvuVU");
equal(mixedEdges,["U:Z","U:v","U:z","V:Z","V:u","V:z","u:v"],"marked mixed theta edges");
const H="yxYX", cycle=["x","y","X","t","Y","T"], old=[];
for(const eps of [1,-1]) {
  const word=xp.map((x,i)=>x+"t"+(((qm[i]==="s")===(eps===1))?H:inverse(H))+"T").join("");
  const e=edges(word);
  assert(cycle.every((x,i)=>e.includes(edge(x,cycle[(i+1)%cycle.length]))),"old Whitehead Hamiltonian cycle at sign "+eps);
  assert([..."xyt"].every(x=>[...word].filter(z=>z===x).length===[...word].filter(z=>z===inv(x)).length),"old H1 zero");
  old.push({eps,word});
}
console.log(JSON.stringify({P:P.map(f=>f.w),Q:Q.map(f=>f.w),marks,mixed,mixedEdges,old,oldNoCutCycle:cycle},null,2));
