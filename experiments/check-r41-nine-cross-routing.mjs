// Node.js >=18. All pass/fail calculations in this file are exact.
const g=(a,b)=>b?g(b,a%b):a<0n?-a:a;
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const G=g(a,b);return[a/G,b/G]};
const dec=s=>{const [a,b=""]=s.split(".");return q(a+b,10n**BigInt(b.length))};
const add=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]), sub=(a,b)=>add(a,[-b[0],b[1]]);
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a), lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const check=(ok,m)=>{if(!ok) throw Error(m)};
function coshBox(u){
  let a=q(1),s=a;
  const v=sq(u);
  for(let k=1;k<=18;k++){a=div(mul(a,v),q((2*k-1)*2*k));s=add(s,a)}
  return [s,add(s,div(div(mul(a,v),q(37*38)),sub(q(1),q(16,39*40))))];
}
function bracket(i,j,lo,hi){
  const a=coshBox(q(i)),b=coshBox(q(j));
  check(lt(coshBox(lo)[1],mul(a[0],b[0])),"lower cosh");
  check(lt(mul(a[1],b[1]),coshBox(hi)[0]),"upper cosh");
}
const [lo,hi]=["3.3419024481","3.3419024483"].map(dec);
bracket(1,1,dec("1.5133740065"),dec("1.5133740067"));
bracket(1,2,dec("2.4444289498"),dec("2.4444289500"));
bracket(2,2,lo,hi);
const labels=[[0,0],[0,-2],[0,-1],[0,1],[0,2],[1,-2],[1,-1],[1,1],[1,2]];
const vertices=labels.map((_,i)=>i);
const terminals=vertices.filter(i=>Math.abs(labels[i][1])===2);
function edges(fixed,h){
  const E=labels.map(()=>[]);
  for(let i=0;i<labels.length;i++) for(let j=i+1;j<labels.length;j++){
    const [a,x]=labels[i],[b,y]=labels[j], r=Math.abs(x),s=Math.abs(y);
    let w;
    if((a===b||!x||!y)&&Math.abs(x-y)===1&&(!fixed||(r&&s))) w=fixed?sub(h,q(2)):q(1);
    else if(a!==b&&r&&s&&!(r===2&&s===2))
      w=r===1&&s===1?(fixed?sub(q(4),h):sub(h,q(2))):(fixed?q(2):sub(h,q(1)));
    if(w){E[i].push([j,w]);E[j].push([i,w])}
  }return E;
}
function test(fixed,h){
  const E=edges(fixed,h);let count=0;
  for(let i=0;i<terminals.length;i++) for(let j=i+1;j<terminals.length;j++){
    const a=terminals[i],b=terminals[j];
    const reward=labels[a][0]===labels[b][0]?q(4):h;
    function dfs(v,mask,total){
      if(v===b){count++;check(!lt(total,reward),"infeasible dual path");return}
      for(const [w,c] of E[v]) if(!(mask&(1<<w))) dfs(w,mask|(1<<w),add(total,c))
    }
    dfs(a,1<<a,q(0));
  }return count;
}
console.log({relaxed:[test(false,lo),test(false,hi)],fixed:[test(true,lo),test(true,hi)]});
// Every dual gap is affine in h, so checking both endpoints covers the interval.
