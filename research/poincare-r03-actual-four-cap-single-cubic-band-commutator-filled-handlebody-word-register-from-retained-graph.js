// Exact old retained groupoid singleton paths, collapsed on the real filled graph.
const rows=[[6,5,-10,-12],[-12,-5,2,-8,5,12,1,-7],[12,10,-5,-6],[-6,-10,7,-1,10,6,8,-2]];
const e={1:[0,1,1],2:[1,0,-1],5:[1,2,2],6:[2,1,-2],7:[0,1,3],8:[1,0,-3],10:[0,2,4],12:[2,0,-4]};
const red=w=>{let s=[];for(const x of w)s.at(-1)===-x?s.pop():s.push(x);return s};
const roots=[2,0,2,1];const filled=rows.map((w,i)=>{let t=roots[i],z=[];for(let g of w){let [u,v,x]=e[Math.abs(g)];if(g<0)[u,v,x]=[v,u,-x];if(t!==u)throw Error("actual path endpoints");z.push(x);t=v;}if(t!==roots[i])throw Error("not a singleton loop");return red(z)});
const words=filled.map(w=>red(w.filter(g=>Math.abs(g)>2).map(g=>Math.sign(g)*(Math.abs(g)-2))));
console.log(JSON.stringify({roots,filled,words}));