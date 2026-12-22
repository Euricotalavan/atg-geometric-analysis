// Deterministic complete equality-roster enumeration, g=2,3,4.
'use strict';
(function () {
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
  function cyclicOrders(n,fn){
    const p=[0];
    function go(mask){
      if(p.length===n){fn(p.slice());return;}
      for(let x=1;x<n;x++)if(!(mask&(1<<x))){
        p.push(x);go(mask|(1<<x));p.pop();
      }
    }
    go(1);
  }
  function natural(p,offset){
    const n=p.length,stack=[];
    for(const x of p){
      if(x===(offset===0?n-1:0))continue; // zero coordinate
      const inverse=x+((x%2===offset)?1:-1);
      if(stack.at(-1)===inverse)stack.pop();else stack.push(x);
    }
    return stack.length===0;
  }
  function successor(p){
    const a=Array(p.length);
    p.forEach((x,i)=>{a[x]=p[(i+1)%p.length]});
    return a;
  }
  function inverse(p){
    const a=Array(p.length);
    p.forEach((x,i)=>{a[x]=i});
    return a;
  }
  function oneCycle(a,b){
    let x=0,k=0;
    do{x=a[b[x]];k++}while(x!==0);
    return k===a.length;
  }
  function trace(h,l){
    const n=h.length,W=[],by=Array.from({length:n},()=>[]);
    let x=0;
    for(let k=0;k<n;k++){
      by[x].push(2*k);
      W.push([x,1]); 
      by[l[x]].push(2*k+1);
      W.push([l[x],-1]);
      x=h[l[x]];
    }
    assert(x===0&&by.every(a=>a.length===2),'permutation did not produce two visits');
    return {W,by};
  }
  function alternating([a,b],other){
    return other.filter(x=>a<x&&x<b).length===1;
  }
  function interval([a,b],other,m){
    const inward=!other.every(x=>a<x&&x<b);
    const start=inward?a:b, end=inward?b:a,inside=[];
    for(let x=(start+1)%m;x!==end;x=(x+1)%m)inside.push(x);
    assert(inside.every(x=>!other.includes(x)),'lobe meets other pure site');
    return {start,end,inside,set:new Set(inside)};
  }
  const totals={};
  for(const g of [2,3,4]){
    const n=2*g+1, orders=[];
    cyclicOrders(n,p=>{
      if(natural(p,0)&&natural(p,1)){
        const a=successor(p);
        orders.push({p,a,b:inverse(a)});
      }
    });
    const counts={},residual=[];
    let fullPairs=0;
    for(const h of orders)for(const l of orders){
      if(!oneCycle(l.a,h.a)||!oneCycle(l.a,h.b))continue;
      fullPairs++;
      const {W,by}=trace(h.a,l.a);
      if(alternating(by[0],by[n-1]) ||
         alternating(by[0],by[1]) ||
         alternating(by[n-1],by[n-2]))continue;
      const I=interval(by[0],by[n-1],2*n);
      const J=interval(by[n-1],by[0],2*n);
      assert(I.inside.every(x=>!J.set.has(x)),'pure lobes have overlapping interiors');
      let bridge=0;
      const LI=[],LJ=[];
      for(let x=1;x<n-1;x++){
        const [a,b]=by[x];
        if(I.set.has(a)&&I.set.has(b))LI.push(x);
        if(J.set.has(a)&&J.set.has(b))LJ.push(x);
        if(I.set.has(a)&&J.set.has(b)||I.set.has(b)&&J.set.has(a))bridge++;
      }
      const key=[bridge,LI.length,LJ.length].join(',');
      counts[key]=(counts[key]||0)+1;
      if(bridge===0||(bridge===1&&(!LI.length||!LJ.length)))continue;
      assert(g===4&&bridge===1&&LI.join()==='1,2'&&LJ.join()==='6,7','unclassified survivor');
      const left=I.inside.map(x=>W[x]).filter(([x])=>LI.includes(x));
      assert(left.length===4&&left[0][0]===left[2][0]&&left[1][0]===left[3][0]&&left[0][0]!==left[1][0],'left internal visits do not alternate');
      const s=W[I.start][1], start1=left.find(([x])=>x===1)[1];
      assert(s===-start1,'complementary interval does not cancel the A letters');
      residual.push({h:h.p,l:l.p,start:s,left});
    }
    totals[g]={orders:orders.length,fullPairs,counts,residual:residual.length};
    if(g===4)console.log(JSON.stringify({g,residual}));
  }
  assert(JSON.stringify(totals)===JSON.stringify({
    2:{orders:10,fullPairs:8,counts:{},residual:0},
    3:{orders:66,fullPairs:104,counts:{"1,0,0":8},residual:0},
    4:{orders:504,fullPairs:2200,counts:{"1,0,0":88,"0,0,0":28,"1,0,2":16,"1,2,2":12,"1,2,0":16},residual:12}
  }),'summary mismatch');
  console.log(JSON.stringify(totals));
}());