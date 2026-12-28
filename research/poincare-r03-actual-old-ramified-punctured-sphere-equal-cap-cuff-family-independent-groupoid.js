// Independent true three-sheet R-punctured sphere groupoid computation.
function red(w){let r=[];for(let x of w){if(r.at(-1)===-x)r.pop();else r.push(x)}return r}
const id={p:[0,1,2],w:[[],[],[]]};
const mul=(x,y)=>({p:x.p.map(s=>y.p[s]),w:x.p.map((s,j)=>red(x.w[j].concat(y.w[s])))});
const chain=(...w)=>w.reduce(mul,id);
function inv(x){let p=[0,0,0],w=[[],[],[]];for(let i=0;i<3;i++){p[x.p[i]]=i;w[x.p[i]]=x.w[i].slice().reverse().map(y=>-y)}return {p,w}}
const p={p:[1,0,2],w:[[],[1],[]]},a={p:[1,0,2],w:[[2],[],[]]},b={p:[0,2,1],w:[[],[],[3]]},c=inv(chain(p,a,b));
const f=mul(a,c),d=mul(a,b),E=chain(f,f,f),C=chain(d,a,inv(d),c);
for(let s=0;s<3;s++)console.log(JSON.stringify({sheet:s,e:{end:E.p[s],word:E.w[s]},C:{end:C.p[s],word:C.w[s]}}));