// Independent finite checks for the weighted peak obstruction; not a topology theorem.
const key=a=>[...a].sort((a,b)=>a-b).join('');
const set=a=>new Set(a);
const equiv=(a,b)=>a.size===b.size&&[...a].every(x=>b.has(x));
const union=(a,b)=>set([...a,...b]);
const sub=(a,b)=>set([...a].filter(x=>!b.has(x)));
const includes=(a,b)=>[...b].every(x=>a.has(x));
const face=a=>[...a].map(v=>sub(a,set([v])));
const pairs=[[0,4],[1,5],[2,6],[3,7]];
const oct=Array.from({length:16},(_,i)=>set(pairs.map((p,j)=>p[(i>>j)&1])));
const known=[[[4,5,6],[7,3]],[[4,5],[7,2,3]],[[4,6],[7,1,3]],
 [[4],[7,1,2,3]],[[5,6],[7,0,3]],[[5],[7,0,2,3]],[[6],[7,0,1,3]]];
const edgeSet=K=>set(K.flatMap(f=>[...f].flatMap(i=>[...f].filter(j=>j>i).map(j=>key([i,j])))));
const facetSet=K=>set(K.map(key));
const eq=(p,msg)=>{if(!p)throw Error(msg)};
function move(K,S,U){
 eq(![...S].some(v=>U.has(v))&&S.size+U.size===5,"bad simplex dimensions");
 const star=K.filter(t=>includes(t,S)), old=face(U).map(f=>union(S,f));
 eq(equiv(facetSet(star),facetSet(old))&&!K.some(t=>includes(t,U)),"illegal local move");
 return [...K.filter(t=>!includes(t,S)),...face(S).map(f=>union(U,f))];
}
function legal(K){
 const s=new Map();for(const t of K){const a=[...t];for(let m=1;m<15;m++){const v=a.filter((_,i)=>(m>>i)&1);s.set(key(v),set(v));}}
 const out=[];
 for(const S of s.values()){
   const st=K.filter(t=>includes(t,S)), U=sub(set(st.flatMap(t=>[...t])),S);
   if(S.size+U.size===5&&equiv(facetSet(st),facetSet(face(U).map(f=>union(S,f))))&&!K.some(t=>includes(t,U)))out.push([S,U]);
 }
 return out;
}
const initial=legal(oct);
eq(initial.length===32&&initial.every(([S,U])=>S.size===3&&pairs.some(p=>key(p)===key(U))),"initial census");
for(const [S,U] of initial){const p=move(oct,S,U);const lower=legal(p).filter(([x])=>x.size<3);eq(lower.length===4&&lower.every(([x])=>x.size===2),"successor census");}
let K=oct,previous=edgeSet(K);
const target=[['37'],[],[],[],[],[],[]];
for(const [i,[s,u]] of known.entries()){K=move(K,set(s),set(u));const now=edgeSet(K);eq(equiv(sub(now,previous),set(target[i])),"unexpected new edge");previous=now;}
eq(equiv(facetSet(K),facetSet(face(set([0,1,2,3,7])))),"wrong terminal facets");
console.log('PASS: 32 initial moves; each successor has four decreasing moves; certified path adds only the initial opposite edge.');
