# Standalone rational verifier for the twenty-seven actual theta second fillings

This is the executable companion of the [marked second-filling theorem](poincare-r03-twelve-hit-theta-twenty-seven-actual-second-fillings-have-certified-hyperbolic-interiors.md). Save the contents of the code block as a single JavaScript file and run it with a recent Node runtime, or evaluate it in a standard JavaScript console with BigInt support. It takes no arguments, contains the actual face tables, marked cusp paths, and integer coordinates of every rational center, requires no packages or network, and prints `Certified 27 cases.` after exact rank, contraction, angle and cusp checks. No numerical shape solver is called. All Laurent/vector calculations in the verification are exact integer or rational. Floating conversions in `fmt` round only reported values, not any comparison used for certification. The six noncertified cases are not included.

```javascript
// Read-only standalone verification. All nonintegral verification bounds use BigInt rational arithmetic.
const raw={"3":{"1":[[7,"2130"],[9,"2013"],[8,"3210"],[6,"0123"]],"2":[[8,"0231"],[9,"0231"],[6,"3102"],[7,"0123"]],"3":[[7,"0312"],[6,"3210"],[9,"2130"],[8,"0123"]],"4":[[6,"1203"],[9,"0123"],[7,"0312"],[8,"3102"]],"6":[[2,"2130"],[4,"2013"],[3,"3210"],[1,"0123"]],"7":[[3,"0231"],[4,"0231"],[1,"3102"],[2,"0123"]],"8":[[2,"0312"],[1,"3210"],[4,"2130"],[3,"0123"]],"9":[[1,"1203"],[4,"0123"],[2,"0312"],[3,"3102"]]},"7":{"1":[[7,"2130"],[9,"2013"],[8,"3210"],[6,"0123"]],"2":[[8,"0231"],[9,"0231"],[6,"3102"],[7,"0123"]],"3":[[7,"0312"],[6,"3210"],[9,"2130"],[8,"0123"]],"4":[[6,"1203"],[10,"1203"],[7,"0312"],[8,"3102"]],"6":[[2,"2130"],[4,"2013"],[3,"3210"],[1,"0123"]],"7":[[3,"0231"],[4,"0231"],[1,"3102"],[2,"0123"]],"8":[[2,"0312"],[1,"3210"],[4,"2130"],[3,"0123"]],"9":[[1,"1203"],[10,"2310"],[2,"0312"],[3,"3102"]],"10":[[10,"1302"],[10,"2031"],[4,"2013"],[9,"3201"]]}};
const markedV={"u":[[18,0],[24,2],[15,2],[36,2],[8,3],[28,2],[7,1],[39,0],[7,2],[32,2]],"mv":[[18,0],[24,2],[15,0],[30,3],[10,1],[39,0],[7,2],[32,2]]};
const cases=[
[3,"V",[-3,2],[0,1,2,3,5],[[16840649116,724169520654],[471856198244,1801062372090],[158687439132,1448927787780],[160456256884,110925231160],[-32095455235,1380145757581],[441360864465,284971000968],[335404681071,263929749291],[-1428693143186,1313310627896]]],
[3,"W",[-3,1],[0,1,2,3,5],[[481739029212,545665952196],[1014578448772,282797366111],[1830192799551,1926971068553],[579689491397,376246204844],[830192799551,1926971068553],[1073954309204,497569299767],[405712144260,218852741466],[1320808544035,1182338275743]]],
[3,"W",[-2,1],[0,1,2,3,5],[[692440400998,318147957810],[1003312608060,97849458327],[3141391973746,3249540721121],[714285714286,247435829653],[2141391973746,3249540721121],[1415879082534,398583106399],[429304013127,107280447008],[2000000000000,1732050807569]]],
[3,"W",[-2,3],[0,1,2,3,5],[[808537167222,1246926228866],[1759083501950,238740028044],[240609329008,1566999082256],[545786352832,634776676859],[-759390670992,1566999082256],[649768863779,1193795854830],[625222711220,258396476353],[745527375724,1041896017481]]],
[3,"Wp",[-4,1],[0,1,2,3,5],[[-647798871261,1721433237247],[1191487883953,508851778833],[1191487883953,508851778833],[290178311196,303145364604],[191487883953,508851778833],[885922253173,557571254020],[885922253173,557571254020],[352201128739,1721433237247]]],
[3,"Wp",[-3,1],[0,1,2,3,5],[[-1176096724727,2301193999011],[1176096724727,344557312054],[1176096724727,344557312054],[216939529422,229410732336],[176096724727,344557312054],[1033060470578,432027095430],[1033060470578,432027095430],[-176096724727,2301193999011]]],
[3,"Wp",[2,1],[0,1,2,3,5],[[419643377607,606290729207],[228155493654,1115142508040],[228155493654,1115142508040],[823899435631,860716618624],[-771844506346,1115142508040],[404256058023,254425889416],[404256058023,254425889416],[1419643377607,606290729207]]],
[7,"V",[-3,1],[0,1,2,3,5,6],[[536034503468,569265943294],[-132121385208,972181278030],[-45036631736,776729198967],[136069507841,408304845047],[661156279453,1012049158564],[498861157757,745429697893],[334018318088,730245227542],[-605846858827,449574834966],[642344762299,1167821218774]]],
[7,"V",[2,1],[0,1,2,3,5,6],[[176723727829,881153154001],[446174853650,1078770251932],[752526111252,877729760463],[2815503072129,2666094460511],[746084185535,529506981906],[1225235068645,1526418995921],[1034451306196,1171136571432],[1430427097073,674234368263],[768739820555,1606560767165]]],
[7,"V",[-3,2],[0,1,2,3,5,6],[[542556881015,573499134138],[-40549841481,1144937448065],[-97152435505,909896540018],[-38924302970,482485667422],[739285973092,901518424398],[381157157545,775674533659],[225546086841,842745388624],[-928591015471,759911184854],[497373951268,1065529045443]]],
[7,"V",[1,2],[0,1,2,3,5,6],[[170703643374,648317151500],[365810173785,1012265538532],[825931879647,1194827945960],[883122359728,5105001940680],[798174491113,618249458793],[821207675863,2087298763476],[1112111806043,1565174084422],[2094414319872,1277424620494],[393340981404,2042685106565]]],
[7,"V",[-2,3],[0,1,2,3,5,6],[[501573063091,525567377353],[288162551753,1254735341485],[-41782207809,1245006937868],[-554551190528,678864095383],[745273932255,762881237186],[140435550357,952598401599],[90386341020,1182903466837],[-1069539427338,2140769786405],[179152980569,1045665769232]]],
[7,"V",[-1,3],[0,1,2,3,5,6],[[425999255900,501856490357],[440026518568,1149370375414],[158426324181,1441242742066],[-1203202868664,1047204705389],[739868086924,735767697211],[-13476482255,1205863608387],[135881338192,1516442458507],[-133357169497,3111664883691],[-54304490162,1179012508507]]],
[7,"W",[-3,1],[0,1,2,3,5,6],[[892781290523,287337650210],[696498394348,527256587667],[383202420541,1933712664954],[768314125482,823412126500],[1131321816970,478249728111],[1449339170892,955892516368],[492594461209,451006379888],[316646641116,1125362884779],[337159808854,1481119844842]]],
[7,"W",[-3,2],[0,1,2,3,5,6],[[1013357143377,404428415104],[831011127774,642366172556],[-156938013165,1736738998650],[874735581460,948708029319],[1304015572901,767708468203],[1502735065345,1315147983335],[636240419247,439535839188],[136790659486,1036003667306],[285606854795,1379492868929]]],
[7,"W",[-1,2],[0,1,2,3,5,6],[[1588269843228,644980265304],[1998482403746,1018093082642],[-857449877978,725237773182],[904073174653,1907792304574],[812136359028,2892586282184],[1205423772625,3613198340540],[962657688188,204456871947],[26289436206,522844198215],[243839747320,1469130216031]]],
[7,"W",[1,2],[0,1,2,3,5,6],[[808690599858,1499873483192],[42687115986,1820337904832],[-141461307902,520462251678],[420781657769,990645991738],[-21828240854,1015708161042],[-145561483007,1432245352007],[1618362945927,636397059709],[439843614352,752271262459],[431972021500,1244007894838]]],
[7,"W",[-1,3],[0,1,2,3,5,6],[[1244232590421,978306830981],[1026151249904,1566212982741],[-397344143010,781312477627],[558345926210,1313838123995],[392268038747,1609750738986],[409375386612,2180953846074],[1093675146878,429474214814],[229881023180,683852974896],[297063479979,1291928496676]]],
[7,"Wp",[-3,1],[0,1,2,3,5,6],[[870063661871,1256927551888],[627681122625,537866222402],[627681122625,537866222402],[81375488882,787178517549],[449384797864,376242689028],[1238072970854,845991723366],[1238072970854,845991723366],[-308232662889,1095304018513],[434802282616,1043427435893]]],
[7,"Wp",[-2,1],[0,1,2,3,5,6],[[1498022021336,1397653415673],[643116088093,332972420547],[643116088093,332972420547],[-226223412730,634875390972],[359590597882,268494157939],[1328062461101,556795404633],[1328062461101,556795404633],[-785503468875,1333175153065],[346065477523,717194017597]]],
[7,"Wp",[1,1],[0,1,2,3,5,6],[[656503268204,228083147941],[-359168060359,472203787555],[-359168060359,472203787555],[2020427258228,1341571452033],[-304302139465,1493350089306],[331773870511,379861785215],[331773870511,379861785215],[1131012566705,642938720485],[1160713244786,1212581458414]]],
[7,"Wp",[2,1],[0,1,2,3,5,6],[[595248966280,350972751618],[-246586328636,735016537071],[-246586328636,735016537071],[1410256443574,1222879111485],[334781268033,1314245139290],[306586849436,605710959837],[306586849436,605710959837],[817986272405,714528199803],[691654799550,1229126438085]]],
[7,"Wp",[-3,2],[0,1,2,3,5,6],[[1061864242438,1047895713836],[522895113622,470828704372],[522895113622,470828704372],[-56142603132,950978964062],[366735813793,401649023037],[1126112368819,714238926846],[1126112368819,714238926846],[-239738406632,1357761366950],[257550925451,1030809941305]]],
[7,"Wp",[-1,2],[0,1,2,3,5,6],[[1215467353285,260706805669],[213457191354,168706352013],[213457191354,168706352013],[-1883551069648,2279020813133],[34532646713,400731022097],[883551069665,366730497946],[883551069665,366730497947],[786542808649,2477044959056],[-1499999999988,1322875655556]]],
[7,"Wp",[1,2],[0,1,2,3,5,6],[[688841707944,345421043979],[-160020437758,581694554825],[-160020437758,581694554825],[1439646667278,1598171308520],[84459466298,1122290464731],[436439222164,534997151343],[436439222164,534997151343],[933321612000,886016953885],[773301174242,1467711508710]]],
[7,"Wp",[-2,3],[0,1,2,3,5,6],[[1112288684250,596369567034],[301695873632,374405795363],[301695873632,374405795363],[-304912385135,1619401530271],[189407189382,485143009516],[908304132399,543623622829],[908304132399,543623622829],[301695873632,1788619357737],[-157298106138,1305151526505]]],
[7,"Wp",[-1,3],[0,1,2,3,5,6],[[960221032630,391356551624],[106924311121,363990175243],[106924311121,363990175243],[257065864122,2529085513636],[39778967370,608643448376],[742934135878,470914486364],[742934135878,470914486364],[893075688879,1636009824757],[0,2000000000000]]]
].map(([nm,port,slope,idx,center])=>({nm,port,slope,idx,center}));
const table=n=>Object.fromEntries(Object.entries(raw[n]).map(([i,row])=>[i,row.map(([j,p])=>({j,p:[...p].map(Number)}))]));

const pathsV=markedV, paths={V:[pathsV.u,pathsV.mv],W:[[[5,3],[25,0],[9,3],[29,2]],[[5,2],[34,0],[9,3],[29,2]]],Wp:[[[6,3],[26,1],[17,2],[31,2]],[[6,1],[37,3],[13,0],[31,2]]]};
function system(nm){const F=table(nm),ids=nm==3?[1,2,3,4,6,7,8,9]:[1,2,3,4,6,7,8,9,10],M=ids.length;const z=Array(2*M+1).fill(0),u=(t,k)=>{let f=z.slice(),i=ids.indexOf(t);if(i<0)throw t;if(k==0)f[2*i]=1;else if(k==1)f[2*i+1]=-1;else {f[2*i]=-1;f[2*i+1]=1;f[2*M]=1;}return f;},su=(x,y)=>x.map((p,i)=>p+y[i]),neg=x=>x.map(y=>-y),mi=(x,y)=>su(x,neg(y)),fl=x=>{let y=x.slice();y[2*M]++;return y;};
const ty=(i,j)=>{if(i>j)[i,j]=[j,i];return [[-1,0,1,2],[-1,-1,2,1],[-1,-1,-1,0]][i][j];},oo=t=>t>=6?[1,0,2,3]:[0,1,2,3];
let P={},W={},classes=[];for(let t of ids){let a=oo(t);for(let j=0;j<4;j++){let p=[j,...[0,1,2,3].filter(k=>k!=j)];let xr=0;for(let k=0;k<4;k++)for(let l=k+1;l<4;l++)if(p[k]>p[l])xr^=1;if(xr)[p[2],p[3]]=[p[3],p[2]];P[4*t+a[j]]=[ty(p[0],p[1]),p.slice(1).map(k=>a[k])];}for(let l=0;l<4;l++)for(let r=l+1;r<4;r++){W[[t,l,r]]=[t,l,r].join(",");classes.push([t,l,r]);}}
const f=x=>W[x]==x?x:W[x]=f(W[x]);for(let [t,l,r] of classes)for(let g=0;g<4;g++)if(g!=l&&g!=r){let q=F[t][g],a=q.p[l],b=q.p[r];W[f([t,l,r])]=f([q.j,Math.min(a,b),Math.max(a,b)]);}
let E={};for(let [t,l,r] of classes){let j=f([t,l,r]),o=oo(t);E[j]=su(E[j]??z,u(t,ty(o[l],o[r])));}
function diff(n,l,r){let [type,arr]=P[n],x=arr.indexOf(l),y=arr.indexOf(r);if(x>y)return fl(diff(n,r,l));if(x==0&&y==1)return fl(z);if(x==0&&y==2)return fl(u(n>>2,type));let f=z.slice(),t=ids.indexOf(n>>2);if(type==0)f[2*t+1]=1;else if(type==1){f[2*t]=1;f[2*t+1]=-1;f[2*M]=1;}else f[2*t]=-1;return f;}
const C={};for(let [g,ps] of Object.entries(paths)){C[g]=[];for(let P0 of ps){let c=z.slice();for(let i=0;i<P0.length;i++){let [n,j]=P0[i],[q]=P0[(i+1)%P0.length],{p}=F[n>>2][j],[l,r]=[0,1,2,3].filter(k=>k!=n%4&&k!=j);c=su(c,mi(diff(n,l,r),diff(q,p[l],p[r])));}C[g].push(c);}}
return {E:Object.values(E),C, ids};
}
const systems={3:system(3),7:system(7)};

const aa=x=>x<0n?-x:x;
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw "D=0";if(d<0){n=-n;d=-d;}let a=aa(n),b=d;while(b)[a,b]=[b,a%b];return [n/a,d/a];}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),ab=a=>[aa(a[0]),a[1]],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],hi=(a,b)=>lt(a,b)?b:a,lo=(a,b)=>lt(a,b)?a:b,sum=a=>a.reduce((a,b)=>add(a,b),rat(0)),fmt=a=>Number((a[0]*1000000000000000n+a[1]-1n)/a[1])/1e15;
const RC0=[rat(0),rat(0)],RC1=[rat(1),rat(0)];const cp=(a,b)=>a.map((x,i)=>add(x,b[i])),cn=a=>a.map(neg),cs=(a,b)=>cp(a,cn(b)),cm=([a,b],[c,d])=>[sub(mul(a,c),mul(b,d)),add(mul(a,d),mul(b,c))],cf=(a,x)=>a.map(y=>mul(y,x)),ci=([a,b])=>{let den=add(mul(a,a),mul(b,b));return [div(a,den),div(neg(b),den)];},cd=(a,b)=>cm(a,ci(b)),cpo=(a,k)=>k==0?RC1:k<0?cpo(ci(a),-k):cm(a,cpo(a,k-1)),cl1=a=>add(ab(a[0]),ab(a[1])),clo=a=>hi(ab(a[0]),ab(a[1]));
const r0=rat(1,1000000);const lnorm=v=>v.map(cl1).reduce(hi,rat(0));const onorm=U=>U.map(row=>sum(row.map(cl1))).reduce(hi,rat(0));
function fvals(R,z,w){let n=z.length;return R.map(x=>cf(z.reduce((A,q,i)=>cm(A,cm(cpo(q,x[2*i]),cpo(w[i],x[2*i+1]))),RC1),rat(x[2*n]%2? -1:1)));}

function exactInv(U){const n=U.length,Y=U.map((r,i)=>r.concat(Array.from({length:n},(_,j)=>i==j?RC1:RC0)));for(let k=0;k<n;k++){const j=Y.findIndex((r,i)=>i>=k&&cl1(r[k])[0]!=0);if(j<0)throw "singular exact";[Y[k],Y[j]]=[Y[j],Y[k]];let s=ci(Y[k][k]);for(let i=k;i<2*n;i++)Y[k][i]=cm(Y[k][i],s);for(let l=0;l<n;l++)if(l!=k){const y=Y[l][k];for(let i=k;i<2*n;i++)Y[l][i]=cs(Y[l][i],cm(y,Y[k][i]));}}
return Y.map(r=>r.slice(n));}
const ratround=q=>rat((q[0]*1000000000000n)/q[1],1000000000000n);
function ri(q){let ls=numericData(q),n=ls.R.length;
const v=q.center.map(x=>x.map(k=>rat(k,1000000000000n))),w=v.map(x=>cs(RC1,x)),f0=fvals(ls.R,v,w),q0=f0.map(z=>cs(z,RC1)),din=v.map(c=>sub(clo(c),r0)),dout=w.map(c=>sub(clo(c),r0));if(din.some(d=>d[0]<=0)||dout.some(d=>d[0]<=0))throw "margin";const p=(i,j)=>i==j?RC1:RC0;
const Z=ls.R.map(s=>v.map((v,i)=>cs(cf(ci(v),rat(s[2*i])),cf(ci(w[i]),rat(s[2*i+1])))));
const df=Z.map((r,k)=>r.map(z=>cm(f0[k],z))), T=exactInv(Z).map(r=>r.map((z,j)=>cd(z,f0[j]).map(ratround)));
const prod=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,h,i)=>cp(s,cm(h,B[i][j])),RC0)));const E=prod(T,df).map((r,i)=>r.map((x,j)=>cs(p(i,j),x)));
const L=ls.R.map(s=>sum(v.flatMap((_,i)=>[div(rat(Math.abs(s[2*i])),din[i]),div(rat(Math.abs(s[2*i+1])),dout[i])])));
const K=ls.R.map(s=>sum(v.flatMap((_,i)=>[div(rat(Math.abs(s[2*i])),mul(din[i],din[i])),div(rat(Math.abs(s[2*i+1])),mul(dout[i],dout[i]))])));
if(L.some(x=>!lt(mul(r0,x),rat(1,2))))throw "exp";
const DF=ls.R.map((_,i)=>mul(cl1(f0[i]),mul(r0,add(mul(rat(2),mul(L[i],L[i])),K[i])))).reduce(hi,rat(0));
const Q=add(onorm(E),mul(onorm(T),DF)),res=lnorm(T.map(r=>r.reduce((s,x,i)=>cp(s,cm(x,q0[i])),RC0)));
if(!lt(add(res,mul(Q,r0)),r0)||!lt(Q,rat(24,1000))||!lt(res,rat(36,1000000000000n)))throw ["failed",q.nm,q.port,q.slope,fmt(Q),fmt(res)];if(v.some(c=>!lt(r0,c[1])))throw "positive";
return {nm:q.nm,port:q.port,slope:q.slope,idx:q.idx,center:q.center,Q:fmt(Q),res:fmt(res)};
}
function numericData(q){const {E,C}=systems[q.nm];let extra=[],[x,y]=q.slope;for(let [p,R] of Object.entries(C))extra.push(p==q.port?R[0].map((c,j)=>c*x+R[1][j]*y):R[0]);return {R:q.idx.map(i=>E[i]).concat(extra),E,C};}

const checked=cases.map(ri);
const K0=10n**18n;
const down=(a)=>{let p=a[0]*K0,q=a[1],t=p/q;return rat(t-(p<0n&&p%q?1n:0n),K0);};
const up=(a)=>neg(down(neg(a)));
const rn=[rat(0),rat(0)], iv=a=>[a,a],Ird=a=>[down(a[0]),up(a[1])],Ia=(a,b)=>Ird([add(a[0],b[0]),add(a[1],b[1])]),In=a=>[neg(a[1]),neg(a[0])],Is=(a,b)=>Ia(a,In(b)),Im=(a,b)=>{const x=a.flatMap(v=>b.map(w=>mul(v,w)));return Ird([x.reduce(lo),x.reduce(hi)]);},Ii=a=>{if(a[0][0]*a[1][0]<=0n)throw "zero interval";return Ird([div(rat(1),a[1]),div(rat(1),a[0])]);},Id=(a,b)=>Im(a,Ii(b)),Iw=(a,b)=>Im(a,iv(rat(b)));
function atan0(x){let A=rat(0),t=x,u=mul(x,x);for(let i=0;i<8;i++){let h=div(t,rat(2*i+1));A=i%2?sub(A,h):add(A,h);t=mul(t,u);}return Ird([A,add(A,div(t,rat(17)))]);}
function atans(x){let M=10n**8n,u=x[0]*M/x[1];return [atan0(rat(u,M))[0],atan0(rat(u+1n,M))[1]];}
const Ipi=Is(Iw(atans(rat(1,5)),16),Iw(atans(rat(1,239)),4));
const pi4=Id(Ipi,iv(rat(4))),pi2=Id(Ipi,iv(rat(2)));
function atanu(x){return lt(rat(1,2),x)?Is(pi4,atans(div(sub(rat(1),x),add(rat(1),x)))):atans(x);}
function arg([a,b]){if(!b[0])throw "real center";if(b[0]<0n)return In(arg([a,neg(b)]));if(a[0]<0n)return Is(Ipi,arg([neg(a),b]));return lt(a,b)?Is(pi2,atanu(div(a,b))):atanu(div(b,a));}
function angles(R,arr){let J=rn,err=rat(0);for(let i=0;i<arr.length;i++){let z=arr[i],w=cs(RC1,z);J=Ia(J,Ia(Iw(arg(z),R[2*i]),Iw(arg(w),R[2*i+1])));err=add(err,add(div(rat(Math.abs(R[2*i])),sub(clo(z),r0)),div(rat(Math.abs(R[2*i+1])),sub(clo(w),r0))));}err=mul(err,r0);return [sub(J[0],err),add(J[1],err)];}
const cfI=x=>x.map(iv),box=x=>x.map(q=>[sub(q,r0),add(q,r0)]),caI=(a,b)=>a.map((x,i)=>Ia(x,b[i])),cnI=a=>a.map(In),csI=(a,b)=>caI(a,cnI(b)),
cmI=([a,b],[c,d])=>[Is(Im(a,c),Im(b,d)),Ia(Im(a,d),Im(b,c))],
cgI=([a,b])=>{let n=Ia(Im(a,a),Im(b,b));return[Id(a,n),Id(In(b),n)];},cdI=(a,b)=>cmI(a,cgI(b));
const v0=cfI(RC0),v1=cfI(RC1),triS=z=>[z,cgI(csI(v1,z)),cdI(csI(z,v1),z)];
const Rmin=rat(-589754512302n,10n**12n),Rmax=rat(-589754512301n,10n**12n),poly=x=>add(add(mul(rat(2),mul(x,mul(x,x))),x),rat(1));if(!(poly(Rmin)[0]<0&&poly(Rmax)[0]>0))throw "root bracket";
const im2=r=>add(rat(1,2),mul(rat(3,4),mul(r,r))),il=rat(872271625460n,10n**12n),ih=rat(872271625463n,10n**12n);if(!lt(mul(il,il),im2(Rmax))||!lt(im2(Rmin),mul(ih,ih)))throw "im bracket";
const a3=[rat(0),rat(1)],b3=[rat(1,2),rat(1,2)],c3=[rat(1),rat(1)],z=[rat(294877256151n,10n**12n),rat(872271625461n,10n**12n)],b7=ci(cs(RC1,z)),c7=cd(cs(z,RC1),z);
const inits={3:[a3,c3,c3,b3,a3,b3,b3,c3],7:[b7,z,z,c7,b7,c7,c7,z,cpo(z,-4)]};
function affines(cq,zz){let nm=cq.nm;const F=table(nm),ids=systems[nm].ids,ty=(i,j)=>{if(i>j)[i,j]=[j,i];return [[-1,0,1,2],[-1,-1,2,1],[-1,-1,-1,0]][i][j];};let D={};for(let i=0;i<ids.length;i++){let o=ids[i],p0=o>=6?[1,0,2,3]:[0,1,2,3],Z=triS(box(zz[i]));for(let j=0;j<4;j++){let p=[j,...[0,1,2,3].filter(b=>b!=j)];let s=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(p[a]>p[b])s^=1;if(s)[p[2],p[3]]=[p[3],p[2]];let C={};C[p0[p[1]]]=v0;C[p0[p[2]]]=v1;C[p0[p[3]]]=Z[ty(p[0],p[1])];D[4*o+p0[j]]=C;}}
const tr={};for(let [port,PP] of Object.entries(paths))if(port!=cq.port){let A0=v1,B0=v0;const P=PP[0];for(let i=0;i<P.length;i++){let [n,f]=P[i],[q]=P[(i+1)%P.length],{p}=F[n>>2][f],[l,r]=[0,1,2,3].filter(x=>x!=n%4&&x!=f),X=D[n],Y=D[q];let A1=cdI(csI(X[l],X[r]),csI(Y[p[l]],Y[p[r]])),B1=csI(X[l],cmI(A1,Y[p[l]]));B0=caI(B0,cmI(A0,B1));A0=cmI(A0,A1);}
const errlo=B0.map(u=>u[0][0]*u[1][0]>0n?lo(ab(u[0]),ab(u[1])):rat(0)).reduce(hi,rat(0));if(!lt(rat(21,25),errlo))throw ["translation bound",cq.nm,cq.port,cq.slope,port];tr[port]=Number((errlo[0]*1000n)/errlo[1])/1000;}
return tr;}
function rank(V){let k=0,W=V.map(r=>r.map(x=>rat(x))),M=W[0].length;for(let j=0;j<M&&k<W.length;j++){let h=W.findIndex((a,i)=>i>=k&&a[j][0]);if(h<0)continue;[W[k],W[h]]=[W[h],W[k]];let s=div(rat(1),W[k][j]);for(let i=j;i<M;i++)W[k][i]=mul(W[k][i],s);for(let l=k+1;l<W.length;l++){let v=W[l][j];for(let i=j;i<M;i++)W[l][i]=sub(W[l][i],mul(v,W[k][i]));}k++;}return k;}
let OO=[];for(let cq of checked){const sys=systems[cq.nm],v=cq.center.map(x=>x.map(y=>rat(y,1000000000000n))),init=inits[cq.nm];
if(rank(sys.E.map(x=>x.slice(0,-1)))!=sys.ids.length-3||rank(cq.idx.map(j=>sys.E[j].slice(0,-1)))!=sys.ids.length-3)throw "edge rank";
const ls=numericData(cq), all=ls.R.slice();for(let [p,H] of Object.entries(sys.C))if(p!=cq.port)all.push(H[1]);
let maxAng=rat(0);for(let [j,R] of all.entries()){const target=j==cq.idx.length+Object.keys(sys.C).indexOf(cq.port)?2:0;const Z=Is(angles(R,v),angles(R,init)),I1=Is(Z,Iw(Ipi,target));
if(!lt(neg(Ipi[0]),I1[0])||!lt(I1[1],Ipi[0]))throw ["branch",cq.nm,cq.port,cq.slope,j,target,I1.map(fmt)];maxAng=hi(maxAng,hi(ab(I1[0]),ab(I1[1])));}
if(!lt(maxAng,rat(72,1000000)))throw "loose angle bound";
const tr=affines(cq,v);
const w=v.map(z=>cs(RC1,z)); const P=sys.C[cq.port][0], J=fvals([P],v,w)[0], JJ=add(mul(J[0],J[0]),mul(J[1],J[1]));
const slopeVar=mul(mul(rat(2),r0),sum(v.flatMap((z,i)=>[
 div(rat(Math.abs(P[2*i])),sub(clo(z),r0)),
 div(rat(Math.abs(P[2*i+1])),sub(clo(w[i]),r0))])));
const l=sub(rat(1),slopeVar),u=add(rat(1),slopeVar);
if(!lt(slopeVar,rat(1,2))||
   !(lt(mul(JJ,mul(u,u)),rat(1))||lt(rat(1),mul(JJ,mul(l,l))))) throw ["nonloxodromic companion",cq.nm,cq.port,cq.slope];OO.push({nm:cq.nm,port:cq.port,slope:cq.slope,maxAng:fmt(maxAng),tr});}
if(OO.length!==27)throw "case count"; console.log("Certified 27 cases.");

```
