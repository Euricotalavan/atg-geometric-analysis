# An actual mixed-label octagon two-hexagon local-eight spherical feed has no sixteen-corner lower cap sum and no two-mark secondary piece when both hexagons oppose the octagon

**R734 exact scoped finite reduced-ribbon exclusion.** Supply the actual original-prime complete d0/d1 chart F=(4,8,4) with actual lower normalized spheres genuine coherent cubes or single hexagonal prism. First M2 actual torus with one unmarked annular d2 foot F and one unmarked upper disk X, middle local defect four supplied by H8=H; remaining two H6 disks A,B account for global remaining middle defect. Supply all three high faces on the SAME actual SPHERICAL local-eight M1 boundary T, with H on one exterior A label and BOTH A,B on the other. Use actual normalized cap identities and the true h0/h1 physical side restoration, as in @11:07:21 and @12:33:25. Then the four genuine lower cap disks have total length twenty, not sixteen. The second genuine M2 boundary carrying A,B must have three complete unmarked square upper caps and actual h0 theta(2,2,2), not the two-mark cap roster. No claim the retained m0 case exists, no other label split exclusion, no arbitrary source theorem.

## 1. Exact actual local data

On first M2 H8, @12:40:30.727361Z3869B forces true total upper rim length eight, H and two squares, F both leaves of true planar bouquet, X outside square. Thus F unmarked rim length four spends F2. The two H6 A,B must occupy the SAME second actual M2 side of local middle defect four (each real M2 defect is multiple of four and remaining F1=4). Its true complete zero-defect upper caps are unmarked squares or marked monogons; its normalized c+2g=3, actual closed singleton-bank boundary mark count even. Toroidal one-cap K8 impossible for two H6; spherical three-cap with m2 has upper lengths1,1,4 and K12, exactly A,B; actual h0-pair graph planar dumbbell (two selfloops and one connecting band) because θ111 gives three length2 caps, not actual1,1,4. With m0 all caps squares, K24, A,B+three squares, planar h0 theta(2,2,2) as in previous @13:10:50.
 
The original M1 sphere local-eight T has four actual lower cap disks. Since H label x, both A/B label y, and each actual exterior label's corner count equals L (true one corner of each label per real lower cap corner), L≡0 mod4. The true four lower length4 or6 cap faces have at most two hexes, so L=16 or20. Their actual h1 disk-band ribbon is orientably embedded in the four-holed sphere T and connected; suppress square nodes to three high nodes of degrees 4,3,3 (H,A,B), five genuine routes. Route weight records actual number of original h1 edges; its parity is even for same high labels and odd for different labels, with positive length. Since all intermediate square nodes have degree two, there is no separate square component. The total weights are L/2. This fully enumerates its possible reduced planar ribbons by pairing the ten high h1 half-edge occurrences, assigning positive compatible path weights and expanding the real square nodes, then checking the genuine cap circuit lengths. In an orientable polygon band ribbon, if q pairs true oriented h1 side occurrences and sigma is the cyclic next side on each physical polygon, the h0 cap walk follows sigma(q(i)) from the h0 side preceding occurrence i. The cycles count actual h0 occurrences (real lower cap corner numbers). This is the actual path-incidence restoration, not a face realization assumption.

The full finite reduced-ribbon check below tests all possible returning loops as well as inter-node edges; no loopless assumption is made.

## 2. Actual second-M2 two-mark simple edge-pair filter

In second-M2 m2, its A and B selfpaired h0 bands yield two genuine marked monogon cap rims, their remaining h0 occurrences pair with one another (actual dumbbell). Choose each real monogon's h1 occurrence among that disk's three cyclic side occurrences; its two sides' neighboring h0 occurrences are the side before it and the side before its next h1 side. Thus the two selfpairs and remaining bridge are exact actual h0-occurrence pairs in the first M1 ribbon. For every such pair, the two associated M1 lower cap D faces are DISTINCT actual physical d0 cap disks, at the unique true M0 sector of that ordinary h0 edge. All three real bands give three DIFFERENT actual h0 edges (unique M2 sector per edge). On the actual genuine coherent cube/prism spheres, any pair of distinct real faces shares at most one actual edge. Consequently the graph of these three actual cap-pairs is simple. This is the literal cap-pair constraint of @11:13:41 and @12:36:43, not hypothetical projection injectivity. In particular if both paired cap lengths are six, these are the two opposite genuine hexagonal prism end faces, which share no real lower edge.

The small complete exact replay below checks all expanded oriented reduced ribbons and all nine two-monogon choices, retaining just simple cap graphs. It returns ZERO L16 shapes, 72 L20 shapes. Among L20 there are 432 candidate simple pair-graph rows and EVERY one has pair-length multiset (4,6),(4,6),(6,6). Thus every actual candidate would require a true lower edge joining the actual opposite hex caps, impossible. No geometric lower face assignment assumed in the enumeration.

```js
function reduced(){
 const id=[0,0,0,0,1,1,1,2,2,2],sig=[1,2,3,0,5,6,4,8,9,7],hq=Array(10).fill(-1);
 const res={"011-16":[],"011-20":[],"001-18":[],"000-20":[]};
 function build(lab,L,weights){
 let q=hq.slice(),sigma=sig.slice(),ids=id.slice(), n=10, node=3;
 for(let [a,b,w] of weights){
  let last=a;
  for(let i=1;i<w;i++){q[last]=n;q[n]=last;last=n+1;sigma.push(n+1,n);ids.push(node,node);n+=2;node++;}
  q[last]=b;q[b]=last;
 }
 let cycles=[],seen=new Set(),face=Array(n);
 for(let h=0;h<n;h++)if(!seen.has(h)){let k=h,cy=[];while(!seen.has(k)){seen.add(k);face[k]=cycles.length;cy.push(k);k=sigma[q[k]];}cycles.push(cy)}
 if(cycles.length!==4||cycles.some(c=>![4,6].includes(c.length)))return;
 res[lab.join('')+"-"+L].push({lab,L,hq:hq.slice(),weights,q,sigma,ids,cycles,face});
 }
 function one(lab,L){
 let edges=Array.from({length:10},(_,i)=>[i,hq[i]]).filter(([a,b])=>a<b);
 let w=edges.map(([a,b])=>[a,b,lab[id[a]]===lab[id[b]]?2:1]);let m=w.reduce((s,x)=>s+x[2],0);
 function increase(i,r){if(i===w.length){if(r===0)build(lab,L,w.map(x=>x.slice()));return}
 let min=w[i][2];for(let a=0;a<=r;a+=2){w[i][2]=min+a;increase(i+1,r-a)}w[i][2]=min;}
 if(m<=L/2&&(L/2-m)%2===0)increase(0,L/2-m);
 }
 function rec(){let i=hq.indexOf(-1);if(i<0){one([0,1,1],16);one([0,1,1],20);one([0,0,1],18);one([0,0,0],20);return}
 for(let j=i+1;j<10;j++)if(hq[j]===-1){hq[i]=j;hq[j]=i;rec();hq[j]=hq[i]=-1}}
 rec();return res;
}
let r=reduced();
console.log(JSON.stringify(Object.fromEntries(Object.entries(r).map(([k,v])=>[k,v.length]))));
const counts={};
for(let rr of r['011-20'])for(let a=4;a<7;a++)for(let b=7;b<10;b++){
 let p=[[a,rr.sigma[a]],[b,rr.sigma[b]],[rr.sigma[rr.sigma[a]],rr.sigma[rr.sigma[b]]]];
 let e=p.map(([i,j])=>[rr.face[i],rr.face[j]]);
 if(e.some(([i,j])=>i===j)||new Set(e.map(x=>x.slice().sort().join())).size!==3)continue;
 let lens=rr.cycles.map(c=>c.length);
 let key=e.map(([i,j])=>[lens[i],lens[j]].sort().join('')).sort().join(' ');
 counts[key]=(counts[key]||0)+1;
}
console.log(JSON.stringify(counts));
```

Actual output:
```json
{"011-16":0,"011-20":72,"001-18":72,"000-20":36}
{"46 46 66":432}
```
Here high labels are encoded H,A,B =0,1,1 for this theorem, 0,0,1 for the unclosed mixed label split, 0,0,0 for the other exact prior all-same proof @13:14:20. The function enumerates all 945 high half-edge pairings once, then all parity-compatible positive path weights summing L/2, expands all intermediate actual squares, and checks boundary cycles; the extra keys merely provide reproducible neighboring counts. No count is an actual-realization census. In the 432 rows every listed pair has its actual h0 edge associated as above. Hence the second M2 m2 case impossible, leaving m0 only with three complete upper squares, genuine theta(2,2,2). No general assertion beyond the supplied scope. QED pending independent literal/JS replay.
