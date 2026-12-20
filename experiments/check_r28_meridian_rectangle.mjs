// Exact arithmetic replay; not a 3D verifier.
const ok=(p,m)=>{if(!p)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),det=([x,y],[u,v])=>x*v-y*u,rng=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const L=[[2,1],[3,1]], rows=[['trivial',[[-3,1],[-4,1]],[3,4],1],['order-4',[[-2,1],[-5,2]],[2,5],4]];
const Q=(n,d=1)=>d>0?[n,d]:[-n,-d],cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],lo=(a,b)=>cmp(a,b)<=0?a:b,hi=(a,b)=>cmp(a,b)>=0?a:b;
function cap([p,q]){const I=[];for(const m of rng(Math.min(0,p)-1,Math.max(0,p)+1))for(const n of rng(-1,q+1)){const [a,b]=[Q(256*m-1,256*p),Q(256*m+1,256*p)].sort(cmp),[c,d]=[Q(256*n-1,256*q),Q(256*n+1,256*q)].sort(cmp);const A=hi([0,1],hi(a,c)),B=lo([1,1],lo(b,d));if(cmp(A,B)<=0)I.push([A,B]);}I.sort((a,b)=>cmp(a[0],b[0]));const k=256*Math.max(Math.abs(p),q);ok(I.length===2&&cmp(I[0][0],[0,1])===0&&cmp(I[0][1],[1,k])===0&&cmp(I[1][0],[k-1,k])===0&&cmp(I[1][1],[1,1])===0,'cap');}
const half=([x,y])=>y>0||(y===0&&x>=0)?0:1;
function pins(slopes,side){return slopes.flatMap((v,j)=>[[v,j+1+(side==='L'?'-':'+')],[v.map(z=>-z),j+1+(side==='L'?'+':'-')]]).sort((a,b)=>half(a[0])-half(b[0])||-det(a[0],b[0])).map(z=>z[1]);}
const rot=(a,b)=>a.some((_,i)=>eq(a.slice(i).concat(a.slice(0,i)),b));
for(const m of rng(-1,1))for(const n of rng(-1,1))if(m||n)ok(Math.max(1,1+4*m,12*m-24*n,-8*m+24*n)>Math.min(7,7+4*m),'deck overlap');
ok(7-1<8&&21-2<24,'deck bounds');ok(7<12&&7<8,'other B lifts');ok(2*256>24&&(24-21)*256>24,'puncture');
const X=p=>rng(0,p-1).map(k=>2+4*k),A=X(2),B=X(3);ok(eq(A,[2,6])&&eq(B,[2,6,10]),'input crossing positions');
let T=[...A.map(x=>[1,x]),...B.map(x=>[2,x])];T=T.filter(([_,x])=>x!==2);ok(T.length===3,'band count');T=T.filter(([_,x])=>x!==6);ok(eq(T,[[2,10]]),'bigon count');
const inv=w=>w.slice().reverse().map(x=>-x);
function cyc(w){const r=[];for(const x of w)if(r.at(-1)===-x)r.pop();else r.push(x);while(r.length>1&&r[0]===-r.at(-1)){r.shift();r.pop();}return r;}
const word=(p,q)=>[...Array(p).fill(1),...Array(q).fill(-2)],mark=w=>cyc(w.flatMap(x=>x===1?[-2,1]:x===-1?[-1,2]:[x])),changes=w=>w.reduce((s,x,i)=>s+(Math.abs(x)!==Math.abs(w[(i+1)%w.length])),0);
ok(det(...L)===-1,'left slope determinant');const reports=[];
for(const [control,R,[q1,q2],group] of rows){[...L,...R].forEach(cap);ok(det(...R)===1,'right slope determinant');ok(rot(pins(L,'L'),pins(R,'R').reverse()),'gluing order');const r=word(2,q1),s=word(3,q2),exponentDet=det([2,-q1],[3,-q2]);ok(Math.abs(exponentDet)===group&&Math.abs(2*q2-3*q1)===group,'group order');const transitions=[mark(r),mark(s)].map(changes);ok(eq(transitions,[4,6]),'transitions');const moved=cyc(s.concat(inv(r)));ok(eq(moved,word(1,q2-q1)),'B slide');const newWord=mark(moved);ok(rot(newWord,word(1,q2-q1+1)),'remarked slide');reports.push({control,group,exponentDet,transitions,newWord,crossings:T});}
console.log(JSON.stringify({rectangle:'PASS',reports},null,2));
