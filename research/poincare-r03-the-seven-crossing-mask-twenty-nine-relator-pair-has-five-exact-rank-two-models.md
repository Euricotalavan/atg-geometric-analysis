# The seven-crossing mask-twenty-nine relators have exactly five actual rank-two models

Use the actual filling genus-two ribbon chart with visit word \(01203245165364\) and oriented rotation mask \(29\) (or the simultaneous mirror) from [the seven-crossing roster](poincare-r03-seven-crossing-genus-two-null-traces-pack-four-actual-essential-systems-and-force-length-above-four-systoles.md). There are exactly five marked handlebody kernels killing its original traced loop. This is a fixed marked chart theorem; no original gluing is recognized here.

## 1. Original marking and low orders

The temporal strips are numbered \(0,\ldots,13\). Collapse the actual tree of strips \(0,1,3,5,6,8\), and call the other eight forward letters \(a,b,c,d,e,f,g,h\) in temporal order. The five genuine cap face words, up to inverses and cyclic rotations, are \(\mathsf{Ce},\mathsf{HDga},\mathsf{hfdc},\mathsf{ABEG},\mathsf{Fb}\), and the trace is \(\mathsf{abcdefgh}\). Uppercase denotes inverse. Thus \(c=e,b=f,d=\mathsf{FHE},a=\mathsf{GFHEh}\), and the two residual words are
\[
              W_1=\mathsf{HehfgFEG},\qquad W_2=\mathsf{GFHEhfeFHfgh}.
\]
Modulo \(W_1\), replace \(\mathsf{HEh}\) by \(\mathsf{fgFEG}\) in \(W_2\), freely reduce and rotate to obtain \(W'_2=\mathsf{HfghFEGfeF}\); thus either pair gives the same quotient. The face-word compiler is rechecked in the companion physical chart; the algebra below uses this precise marking.

Suppose the actual images of \((e,f,g,h)\) generate \(F_2\). Use the faithful completed rational free-group expansion with exponentials of a free basis, as in [the five-small-target calculation](poincare-r03-the-actual-seven-crossing-four-center-chart-has-five-small-marked-handlebody-targets-and-an-exact-conic.md). For independent degree-one vectors choose the corresponding **full** logarithms \(X,Y\) as coordinates: formal substitution with invertible linear part is a complete filtered automorphism, and they are primitive. Write \(e_1,f_1,g_1,h_1\) for abelianizations. The two degree-two determinant equations are
\[
 e_1\wedge h_1+e_1\wedge g_1+f_1\wedge g_1=0,\quad
 g_1\wedge h_1-e_1\wedge f_1+f_1\wedge h_1-e_1\wedge h_1=0.
\]
They follow by summing half the pairwise brackets of the signed linear letters in the balanced words.

If \(e_1,f_1\) are independent, take \(X=\log e,\ Y=\log f\) and put \(g_1=(x,y),h_1=(z,w)\). Then \(w=x-y\), \((y+1)z=(x-1)w-1\). Here \(y=-1\) would give \(x^2=2\), impossible over the rationals. With doubled second-order log coefficients \(m,n\) of \(g,h\), the coefficients of \([X,[X,Y]],[Y,[X,Y]]\) in the degree-three difference for \(W_1\), multiplied by two, are \((n-wz+m-x-xw,\ m-x-xw)\). Hence \(m=x(1+w)\), \(n=wz\). The corresponding two doubled coefficients of \(W'_2\) now become \(((w+1)(x+1-z),(w+1)(y-w))\). These identities follow by the cubic exponential expansion, with the last substitution replayed symbolically in §3. If \(w\ne-1\), they give \(x=-1,\ y=w=-1/2,\ z=0\). This is a genuine phase, not a forbidden fractional coordinate: in the \((e_1,h_1)\) basis it is \(f_1=-2h_1,\ g_1=h_1-e_1\).

If instead \(w=-1\), put \(d_0=1+y\), so \(x=y-1,\ z=-x/d_0,\ m=0,\ n=-z\). The next section treats this case. For now, if \(e_1,f_1\) are dependent but \(e_1\ne0\), the equations and rank two imply \(e_1,g_1\) independent (otherwise the first equation also makes \(h_1\) dependent). Take \(X=\log e,\ Y=\log g,\ f_1=(k,0), h_1=(z,w)\). Then \(w=-1-k,\ z=1-k^2\). Writing \(m,n\) for the doubled second-order coefficients of \(f,h\), the first doubled cubic pair is \((n-wz+k^2+k,-m-w(w+1))\), giving \(m=-k(k+1),\ n=wz+m\). The second doubled pair is \((-k^2(k+1),-(k+1)(k+2))\), so \(k=-1\), \(h_1=0\). Lastly if \(e_1=0\), the two degree-two equations reduce to \(f_1\wedge g_1=(f_1+g_1)\wedge h_1=0\); rank two then forces \(f_1,h_1\) independent and \(g_1=-f_1\).

## 2. Fourth degree and exact words

In the remaining case \(w=-1\), the baselines in the complete group-like series are \(G_0=\exp(xX+yY)\), \(H_0=\exp(zX-Y-z[X,Y]/2)\). Write \(g=G_0U,h=H_0V\), where \(U,V\) start in degree three. The two baseline relators have zero differences through degree three. If their degree-four components have coordinates
\[
       a_i=[XXXY]W_i,\quad b_i=[XYXY]W_i/2,\quad c_i=-[YYYX]W_i
\]
(where \(i=2\) means \(W'_2\)), write \(U_3=uJ+vK,V_3=sJ+tK\) in the primitive degree-three basis \(J=[X,[X,Y]], K=[Y,[X,Y]]\). Signed linear prefixes preceding correction inserts for the two words are respectively \((X+Y,X)\) and \(((1-z)X+2Y,xX+(y+1)Y)\). Thus the change in these three selected coordinates is
\[
   (u+s,\ u+v+t,\ v),\qquad
   ((1-z)u+xs,\ 2u+(1-z)v+(y+1)s+xt,\ 2v+(y+1)t).
\]
This follows from the Lie words \([X,J],[Y,J]=[X,K],[Y,K]\) with the selected monomial coefficients \(1,2,-1\), respectively. Cancelling \(s,t,v\) using row 1 and the third coordinate in row 2 gives
\[
 d_0u=-(1-y)c_1-d_0b_1+c_2,\qquad (1-z-x)u+a_2-xa_1=0.
\]
On multiplying the second equation by \(d_0\) and substituting the first, the left side is \(xy/6\), by the exact (denominator-cleared) sparse expansion in §3. Hence \(y=0\) or \(1\). The coordinates give the first two rows below; the half phase and the two dependent phases give the last three. The displayed model's two independent axes are taken to be the **actual** words in those slots, before we know that these words freely generate. Thus each auxiliary difference starts in degree at least two.
\[
\begin{array}{c|cccc|c|c}
 &e&f&g&h&\text{axis slots}&\text{correction slots}\\\hline
 A&p&q&P&pQ&e,f&g,h\\
 B&p&q&q&Q&e,f&g,h\\
 C&p&P&q&1&e,g&f,h\\
 D&1&p&P&q&f,h&e,g\\
 E&p&QQ&qP&q&e,h&f,g
\end{array}
\]
Direct free reduction verifies each model satisfies both physical relators. To see that there are no other words with these degree-one data, take \(j\ge2\) the first nonzero degree of either auxiliary difference; the two leading differences \(U_j,V_j\) are primitive. At degree \(j+1\) the two relators give \([L_1,U_j]+[M_1,V_j]=0=[L_2,U_j]+[M_2,V_j]\), by the signed linear prefix rule (a negative correction is inserted before its inverse baseline). In the \(p_1,q_1\) basis the rows are
\[
\begin{array}{c|cc|cc}
 &L_1&M_1&L_2&M_2\\\hline
 A&(1,1)&(1,0)&(0,2)&(-1,1)\\
 B&(1,1)&(1,0)&(1,2)&(0,2)\\
 C&(0,-1)&(1,0)&(-1,-1)&(-1,1)\\
 D&(1,-1)&(1,0)&(2,0)&(1,-1)\\
 E&(1,-1)&(1,-2)&(0,-2)&(1,-3)
\end{array}
\]
The determinant of \((L_1+tL_2,M_1+tM_2)\) is \(\pm(2t^2-1)\). At its two zeros the first form is nonzero and the second is its multiple by, respectively by row, \(1-t,\ (1+t)^{-1},\ 1-1/t,\ (1+t)/(1+2t),\ 1+t\); each ratio takes different values at the two roots. The centralizer of a nonzero linear form in the free associative power series consists of power series in that form (change variables to make it the first letter, and compare coefficients in its commutator). A primitive homogeneous term in that centralizer has degree one or is zero. Applying this fact at both roots gives \(U_j=V_j=0\), contradiction. Injectivity of the faithful expansion now proves the displayed exact free words. The original onto hypothesis then makes each chosen pair \(p,q\) an actual basis by Hopficity.

The five kernels are distinct: the \(2\)-plane kernels of the four displayed abelianized tuple entries are already distinct (read the two normalizing basis slots). Each tuple gives an onto map from the actual original surface group killing the actual trace, not just a presentation shadow. [Jaco's maximal-rank realization, Lemma 4.1, pp. 373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0) realizes each by a marked handlebody; [Biringer–Johnson–Minsky, Lemma 4.2, pp. 15–16](https://arxiv.org/pdf/1011.0021#page=15) makes it unique with this marking. No gluing assertion follows solely from this classification.

## 3. Exact arithmetic replay

The sparse replay uses BigInt scalar polynomials in \(y,x\) through degree four, and scales the exponentials of doubled logs by \(384\), with additional weight \(d_0^j\) in degree \(j\) before inserting the normalized \(z\) fraction. The three selected monomial coefficients, their compatibility, the two solved cubic pairs, all five literal models and all signed linear prefixes are checked. The first cubic pairs before substitution follow from the same expansion with the two unsolved quadratic log coefficients.

~~~js

const K=c=>c?new Map([["0,0",BigInt(c)]]):new Map(),Y=new Map([["1,0",1n]]),U=new Map([["0,1",1n]]);
function add(p,q){const r=new Map(p);for(const [m,z] of q){const t=(r.get(m)||0n)+z;if(t)r.set(m,t);else r.delete(m);}return r;}
const sum=(...ps)=>ps.reduce(add,K(0)),scale=(c,p)=>c?new Map([...p].map(([m,z])=>[m,BigInt(c)*z])):K(0),neg=p=>scale(-1,p),sub=(a,b)=>add(a,neg(b));
function mul(p,q){let r=K(0);for(const [m,z] of p)for(const [n,w] of q){const [a,b]=m.split(",").map(Number),[c,d]=n.split(",").map(Number);r=add(r,new Map([[[(a+c),(b+d)].join(","),z*w]]));}return r;}
function MAdd(a,b){const r=new Map(a);for(const [w,p] of b){const q=add(r.get(w)||K(0),p);if(q.size)r.set(w,q);else r.delete(w);}return r;}
function MMul(a,b){const r=new Map();for(const [w,p] of a)for(const [z,q] of b)if(w.length+z.length<=4){const s=add(r.get(w+z)||K(0),mul(p,q));if(s.size)r.set(w+z,s);else r.delete(w+z);}return r;}
const MScale=(c,a)=>c?new Map([...a].map(([m,z])=>[m,scale(c,z)])):new Map();
function exp(L){let P=new Map([["",K(1)]]),r=new Map();
const scales=[384,192,48,8,1];for(let i=0;i<=4;i++){r=MAdd(r,MScale(scales[i],P));P=MMul(P,L);}return r;}

const d=add(K(1),Y),x=sub(Y,K(1)),prod=(...args)=>args.reduce(mul,K(1)),power=(p,n)=>Array.from({length:n},()=>p).reduce(mul,K(1));
// doubled logarithms; weight each homogeneous degree k by d^k.
const L={
 e:new Map([["X",scale(2,d)]]), f:new Map([["Y",scale(2,d)]]),
 g:new Map([["X",scale(2,mul(d,x))],["Y",scale(2,mul(d,Y))]]),
 h:new Map([["X",scale(-2,x)],["Y",scale(-2,d)],["XY",mul(x,d)],["YX",neg(mul(x,d))]])
};
const W=["HehfgFEG","HfghFEGfeF"],powers=["XXXY","XYXY","YYYX"];
const D=384n**10n;
const W4=W.map(s=>MScale(384n**BigInt(10-s.length),[...s].map(z=>exp(MScale(z===z.toLowerCase()?1:-1,L[z.toLowerCase()]))).reduce(MMul)));
for(const r of W4)for(const [w,p] of r)if(w.length>0&&w.length<4&&p.size)throw Error("lower support "+w);
const [[a,b,c],[g,e,f]]=W4.map(r=>powers.map((w,j)=>scale(j===1?1:j===0?2:-2,r.get(w)||K(0)))); // 2D d^4 times Lie coordinates
const aU=sum(scale(-1,mul(sub(K(1),Y),c)),neg(mul(d,b)),f);
const num=sum(mul(sub(mul(d,sub(K(1),x)),neg(x)),aU),prod(d,d,sub(g,mul(x,a))));
const expect=prod(power(d,5),x,Y,K(D));
if(sub(scale(3,num),expect).size)throw Error("fourth compatibility not xy/6!");
console.log("Exact m29 fourth-order obstruction and order<4 baseline verified");

const W1="HehfgFEG",W2="GFHEhfeFHfgh",W2p="HfghFEGfeF";
function rw(s){let a=[];for(const c of s){if(a.at(-1)===inv(c))a.pop();else a.push(c);}return a.join("");}
const inv=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase(), iw=w=>[...w].reverse().map(inv).join("");
function put(w,m){return rw([...w].map(c=>c===c.toLowerCase()?m[c]:iw(m[c.toLowerCase()])).join(""));}
const models=[
[{e:"p",f:"QQ",g:"qP",h:"q"},"fg","1-1;1-2;0-2;1-3"],
[{e:"p",f:"q",g:"P",h:"pQ"},"gh","11;10;02;-11"],
[{e:"p",f:"q",g:"q",h:"Q"},"gh","11;10;12;02"],
[{e:"p",f:"P",g:"q",h:""},"fh","0-1;10;-1-1;-11"],
[{e:"",f:"p",g:"P",h:"q"},"eg","1-1;10;20;1-1"]
];
function coeff(arr,m,s){const V={p:[1,0],P:[-1,0],q:[0,1],Q:[0,-1]};return [...s].map(v=>arr.reduce(([a,b],c,i)=>{if(c.toLowerCase()!==v)return [a,b];const sign=c===v?1:-1,n=arr.slice(0,i+(sign<0?1:0)).map(c=>c===c.toLowerCase()?m[c]:iw(m[c.toLowerCase()])).join("");
const [x,y]=[...n].map(t=>V[t]).reduce(([a,b],[x,y])=>[a+x,b+y],[0,0]);return [a+sign*x,b+sign*y];},[0,0]).join("")).join(";");}
for(const [m,s,t] of models){const r=[W1,W2p].map(w=>coeff([...w],m,s)).join(";");if([W1,W2,W2p].some(w=>put(w,m))||(t!=="?"&&r!==t))throw Error("model or coefficient");}
const X=U;
function rel3(L,s){const r=[...s].map(c=>exp(MScale(c===c.toLowerCase()?1:-1,L[c.toLowerCase()]))).reduce(MMul);return r;}
function ell(x,y,u=K(0)){return new Map([["X",scale(2,x)],["Y",scale(2,y)],["XY",u],["YX",neg(u)]]);}
function checkCubic(L,pair){
[W1,W2p].forEach((w,i)=>{const r=rel3(L,w),D=384n**BigInt(w.length);
for(const [s,p] of r)if(s.length===1||s.length===2){if(p.size)throw Error("low degree "+s);}
for(const [j,s] of ["XXY","YYX"].entries())if(sub(scale(j?-2:2,r.get(s)||K(0)),mul(K(D),pair[i][j])).size)throw Error("cubic coefficient");});}
const w=sub(X,Y),dz=sub(mul(sub(X,K(1)),w),K(1)),Dx=mul(d,X),Dy=mul(d,Y),Dw=mul(d,w),dm=mul(d,mul(X,add(K(1),w))),dn=mul(w,dz);
const Dz=dz,dd=mul(d,d);
const earlier=(m,n)=>({e:ell(d,K(0)),f:ell(K(0),d),g:ell(Dx,Dy,mul(d,m)),h:ell(Dz,Dw,mul(d,n))});
checkCubic(earlier(dm,dn),[[K(0),K(0)],[prod(dd,add(K(1),w),sub(mul(d,add(X,K(1))),Dz)),prod(dd,d,add(K(1),w),sub(Y,w))]]);
const k=X,v=neg(add(K(1),k)),t=sub(K(1),mul(k,k)),u=neg(mul(k,add(K(1),k))),n=add(mul(v,t),u);
checkCubic({e:ell(K(1),K(0)),f:ell(k,K(0),u),g:ell(K(0),K(1)),h:ell(t,v,n)},[[K(0),K(0)],[neg(prod(k,k,add(K(1),k))),neg(prod(add(K(1),k),add(K(2),k)))]]);
console.log("Exact m29 cubic and five free-word models with both prefix rows verified");

~~~
