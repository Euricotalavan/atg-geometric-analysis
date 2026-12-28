// R681 C6 two double-own targets, sole closed pair. Parity of actual region-pair state edges.
// Region 0 exterior O, 1 F outside I, 2 G, 3/4 inner regions.
const m=5,idx=(c,a,b)=>c*m*m+5*a+b,bit=(c,a,b)=>1n<<BigInt(idx(c,a,b));
const edge=(c,r,x,y,w)=>r?[idx(c,w,x),idx(c,w,y)]:[idx(c,x,w),idx(c,y,w)];
const ep=e=> (1n<<BigInt(e[0]))^(1n<<BigInt(e[1]));
function sing(U,V){
 let a=[];for(let c=0;c<2;c++)for(let d=0;d<2;d++)for(let r=0;r<2;r++)for(let s=0;s<2;s++)for(let w=0;w<5;w++){
 let x=edge(c,r,...U,w),y=edge(d,s,...V,w);
 a.push({p:ep(x)^ep(y),e:[x,y],key:[c,d,r,s,w],c,d,r,s,w});}
 return a;
}
function doub(U,V){
 let a=[];for(let c=0;c<2;c++)for(let r=0;r<2;r++)for(let q=0;q<2;q++){
 let x=r?V:U,y=r?U:V,z=[idx(c,x[0],y[q]),idx(c,x[1],y[1-q])];
 a.push({p:ep(z),e:[z],key:[c,r,q]});}return a;
}
const Oidx=[0,2],Bidx=[[1,3],[1,5],[3,5]];
function shortStart(pair){return (pair[1]+6-pair[0])%6===2?pair[0]:pair[1]}
function lobe(pair,i){if(pair.includes(i))throw Error("own vertex queried");return i===(shortStart(pair)+1)%6?0:1}
const defs=[
 ["DD",[[0,2],[0,1]],[[1,3],[1,4]],[1,2,3,4],[0,1,-1,1,1],[0,0,0,1,-1]],
 ["DNs",[[0,2],[0,1]],[[1,3],[3,4]],[2,3,3,4],[0,1,-1,1,1],[0,0,0,1,2]],
 ["DNl",[[0,2],[0,1]],[[3,4],[1,3]],[2,3,3,4],[0,1,-1,1,1],[0,0,0,1,2]],
 ["NDs",[[0,1],[1,2]],[[1,3],[1,4]],[0,2,3,4],[0,1,2,1,1],[0,0,0,1,-1]],
 ["NDl",[[1,2],[0,1]],[[1,3],[1,4]],[0,2,3,4],[0,1,2,1,1],[0,0,0,1,-1]]
];
function perms(a){if(!a.length)return[[]];return a.flatMap((x,i)=>perms(a.filter((v,j)=>j!==i)).map(r=>[x,...r]))}
function tips(def){
 let m=new Map();for(const t of perms(def[3]))for(let neg=0;neg<2;neg++){
 let w=def.slice(4).map(h=>t.reduce((a,r,i)=>a+(i===neg?-1:1)*h[r],0));
 if(Math.abs(w[0])===Math.abs(w[1]))m.set(t.join(","),t);
 }return [...m.values()].sort((a,b)=>a.join(",").localeCompare(b.join(",")));
}
function tpar(t){return bit(0,0,t[0])^bit(0,0,t[1])^bit(1,0,t[3])^bit(1,t[2],0);}
function gp(a,b){
 let m=new Map();for(const x of a)for(const y of b){let k=x.p^y.p;if(!m.has(k))m.set(k,[]);m.get(k).push([x,y]);}return m;
}
function dec(v){return [Math.floor(v/25),Math.floor((v%25)/5),v%5]}
function terminal(caseName,t,events,singles){
 if(!["DD","NDs","NDl"].includes(caseName))return false;
 const R=3,endpoints=[idx(0,0,t[0]),idx(0,0,t[1]),idx(1,0,t[3]),idx(1,t[2],0)];
 let occ=new Set(),cross=[0,0,0,0],end=[0,0,0,0];
 for(let z of endpoints){let [c,a,b]=dec(z);if(a===R){occ.add(2*c);end[2*c]++}if(b===R){occ.add(2*c+1);end[2*c+1]++}}
 for(let [x,y] of events){let [c,a,b]=dec(x),[d,f,g]=dec(y);if(c!==d)throw Error("bad component");
 for(let r=0;r<2;r++){let u=[a,b][r]===R,v=[f,g][r]===R;if(u||v)occ.add(2*c+r);if(u!==v)cross[2*c+r]++}}
 if(occ.size!==1)return false;let role=[...occ][0];
 return cross[role]===1&&end[role]===1&&singles.some(s=>s.c===s.d&&s.r===s.s&&s.w===R&&2*s.c+1-s.r===role);
}
let summary=[],witness=[];
for(const def of defs)for(const B of Bidx){
 const [name,O,I]=def,rem=[0,1,2,3,4,5].filter(x=>!Oidx.includes(x)&&!B.includes(x));
 const a=doub(I[lobe(B,0)],I[lobe(B,2)]),b=doub(O[lobe(Oidx,B[0])],O[lobe(Oidx,B[1])]);
 const c=sing(O[lobe(Oidx,rem[0])],I[lobe(B,rem[0])]),d=sing(O[lobe(Oidx,rem[1])],I[lobe(B,rem[1])]);
 const P=gp(a,b),Q=gp(c,d),T=tips(def);let count=0,rejected=0,tipPass=0;
 for(let t of T){let yes=false,p=tpar(t);for(let [k,v] of P){let w=Q.get(p^k);if(!w)continue;
 for(let [A,Bb] of v)for(let [C,D] of w){count++;yes=true;let ok=terminal(name,t,[...A.e,...Bb.e,...C.e,...D.e],[C,D]);if(ok)rejected++;
 witness.push([name,B.join(""),t,A.key,Bb.key,C.key,D.key,ok?1:0]);
 }}if(yes)tipPass++}
 summary.push([name,B.join(""),T.length,count,rejected,tipPass]);
}
return {summary,witness:witness.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))};
