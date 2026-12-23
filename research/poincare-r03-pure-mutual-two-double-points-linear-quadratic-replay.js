function ribbon(co,type,rP,rQ,ord,yrev=false){
const E=new Map(),G={},V={},B={},K={};
const inv=n=>n.endsWith("+")?n.slice(0,-1)+"-":n.slice(0,-1)+"+";
const push=(o,k,v)=>{(o[k]??=[]).push(v);};
const edge=(k,v,w,t)=>{push(G,v,k+"+");push(G,w,k+"-");E.set(k,t); B[k+"+L"]=k+"-"+(t?"L":"R");B[k+"+R"]=k+"-"+(t?"R":"L");B[k+"-L"]=k+"+"+(t?"L":"R");B[k+"-R"]=k+"+"+(t?"R":"L");};
for(let i=0;i<4;i++)edge("e"+i,ord[i],ord[(i+1)%4],0);
const [xs,xe,ys,ye]=co?["3","0","2","1"]:["2","3","1","0"];
const path=(q,s,e,vs,ts)=>{let p=[s,...vs,e];for(let i=0;i+1<p.length;i++)edge(q+i,p[i],p[i+1],ts[i]);};
if(type==="m"){
  path("x",xs,xe,["P","Q"],[0,0,co?1:0]);path("y",ys,ye,yrev?["Q","P"]:["P","Q"],[co?1:0,0,0]);
  for(let i=0;i<2;i++) {
    let p=["P","Q"][i], j=yrev?1-i:i, s=[rP,rQ][i];
    let A="x"+i+"-",B="x"+(i+1)+"+",C="y"+j+"-",D="y"+(j+1)+"+";
    V[p]=s?[A,C,B,D]:[A,D,B,C];
  }
}
for(let i=0;i<4;i++){let p=ord[i];V[p]=["e"+i+"+",G[p].filter(x=>!x.startsWith("e"))[0],"e"+((i+3)%4)+"-"];}
for(let rot of Object.values(V))for(let j=0;j<rot.length;j++){let a=rot[j]+"L",b=rot[(j+1)%rot.length]+"R";K[a]=b;K[b]=a;}
const rem=new Set(Object.keys(B)),out=[];
const inside=(i,s,t)=>{for(let j=ord.indexOf(s);j!==ord.indexOf(t);j=(j+1)%4)if(j===i)return true;return false;};
while(rem.size){
 let start=[...rem].find(x=>/^e[0-3]\+L$/.test(x))??rem.values().next().value;
 let s=start,D=[]; do{if(!rem.has(s)||!rem.has(B[s]))throw Error("orbit");D.push(s);rem.delete(s);rem.delete(B[s]);s=K[B[s]];}while(s!==start);
 let C=D.map(x=>x.slice(0,-1));
 let es=D.filter(x=>/^e[0-3]\+L$/.test(x)||/^e[0-3]\-R$/.test(x)).map(x=>+x[1]);
 let ext=D.some(x=>/^e[0-3]\+R$/.test(x)||/^e[0-3]\-L$/.test(x));
 let P=C.filter(x=>!x.startsWith("e")).map(x=>x.slice(0,-1));
 let good=!ext&&new Set(P).size===P.length&&es.every(i=>inside(i,"0","1")===inside(i,"2","3"));
 let m={x2:"g",y0:"h",y1:"k",y2:"l"};
 let swap=w=>[...w].reverse().map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join("");
 let W=C.map(r=>{let e=r.slice(0,-1),w=e==="e3"?"aaa":m[e]??"";return r.endsWith("+")?w:swap(w);}).join("");
 out.push({C,es,ext,P,good,W});
}
return out.filter(x=>!x.ext);
}
const ORD=["0123","0132","0213","0231","0312","0321"];

const inv=w=>[...w].reverse().map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join("");
const pow=(a,n)=>n<0?inv(a).repeat(-n):a.repeat(n);
const red=w=>{let s=[];for(let x of w){if(s.length&&s.at(-1)===inv(x))s.pop();else s.push(x);}return s.join("");};
const cyc=w=>{let y=red(w);while(y.length>1&&y.at(-1)===inv(y[0]))y=y.slice(1,-1);return y;};
const ab=(w,B)=>[...w.toLowerCase()].reduce((v,c)=>v^(1<<B.indexOf(c)),0);
const sub=(w,x,v)=>red([...w].map(c=>c===x?v:c===inv(x)?inv(v):c).join(""));
function solve(w,x,z){let p=w.toLowerCase().indexOf(x);let a=w.slice(0,p),s=w.slice(p+1);let v=inv(a)+z+inv(s);return red(w[p]===x?v:inv(v));}
function elim(H, vars, mods, X=[]){
 if(!H.length)return {Vars:vars,X,dWords:mods};
 for(let i=0;i<H.length;i++) for(let x of vars.filter(y=>y!=="a")){
  let C=cyc(H[i]); if([...C.toLowerCase()].filter(c=>c===x).length!==1)continue;
  let v=solve(C,x,String.fromCharCode(112+X.length));
  let o=elim(H.filter((_,j)=>i!==j).map(w=>sub(w,x,v)),vars.filter(y=>y!==x),mods.map(w=>sub(w,x,v)),[...X,{i,x,v}]);
  if(o)return o;
 }
 return null;
}
function rankQ(w,B) {
 if(ab(w,B)!==0)return -1;
 let n=B.length,Q=B.map(()=>0),v=0;
 for(let c of w){let i=B.indexOf(c.toLowerCase());if(i<0)throw Error("word="+w+" variables="+B);for(let z=0;z<n;z++)if(v>>z&1)Q[z]^=1<<i;if(c===inv(c.toLowerCase()))Q[i]^=1<<i;v^=1<<i;}
 let basis=[],rank=0;
 for(let x of Q){for(let i=0;i<n&&x;i++)if(x>>i&1){if(basis[i])x^=basis[i];else{basis[i]=x;rank++;break;}}}return rank;
}
const d=(R,u)=>"g"+pow("a",u)+"hkl"+pow("a",(R.co?1:-1)*(u+3*(R.ord.indexOf("3")<R.ord.indexOf("2")?1:0)));

const tally = {};
const rows = [];
for (const co of [true,false]) for (const yrev of [false,true])
for (const p of [0,1]) for (const q of [0,1]) for (const ord of ORD) {
  const rg=ribbon(co,"m",p,q,ord,yrev);
  for (const O of rg.filter(K=>K.good)) {
    const H=rg.filter(K=>K!==O).map(K=>K.W);
    const label=(co?"co":"op")+(H.length+1);
    tally[label]??=[0,0,0];
    tally[label][0]++;
    const inputs=[0,1,2,3].map(u=>d({co,ord},u));
    let span=new Set([0]);
    for(const w of H) for(const v of [...span]) span.add(v^ab(w,[..."aghkl"]));
    if(!span.has(ab(inputs[0],[..."aghkl"])))continue;
    tally[label][1]++;
    const e=elim(H,[..."aghkl"],[O.W,...inputs]);
    if(!e) throw Error("a linear survivor has no cuff elimination");
    const B=e.Vars;
    const Q=e.dWords.slice(1).map(w=>rankQ(w.replace(/[p-z]/gi,""),B));
    if(Q.every(q=>q<B.length))continue;
    tally[label][2]++;
    const P=e.dWords.slice(1).map(w=>ab(w.replace(/[^p-s]/gi,""),[..."pqrs"]));
    if(!P.every(p=>p===P[0]))throw Error("phase changed hidden parity");
    rows.push({sign:co?"co":"op", y:yrev?"QP":"PQ",rot:""+p+q,ord,j:O.W,H,
      eliminate:e.X,visible:B.join(""),ranks:Q,hiddenParity:P[0]});
  }
}
const expected={co2:[14,0,0],co3:[18,8,4],co4:[4,2,2],op3:[54,18,12],op5:[12,10,0]};
for(const [k,v] of Object.entries(expected))if(tally[k].join()!==v.join())throw Error(k+" disagrees");
if(Object.keys(tally).length!==5||rows.length!==18)throw Error("unexpected menu");
console.log(JSON.stringify({tally,survivors:rows}));
