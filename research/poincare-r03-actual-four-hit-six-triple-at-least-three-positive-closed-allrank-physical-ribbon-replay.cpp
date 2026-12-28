// R659 exact all-rank replay: actual E-positive connected six-triple four-hit with >=3 positive closed lists.
// Physical/cap kernel adapted from seat 6 exact R658 full-rank source.
#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
struct Shape{int p,P,E,off;vector<int>C;};
int binaryRank(int*col,int D){int basis[7]={},r=0;for(int y=0;y<6;y++){int x=col[y];for(int i=D-1;i>=0;i--)if(x>>i&1){if(basis[i])x^=basis[i];else{basis[i]=x;r++;break;}}}return r;}
bool connected(const vector<int>&support){int reached=1;for(int i=0;i<6;i++)for(int x:support)if(x&reached)reached|=x;return reached==63;}
const int Q=18,T=6,V=26,E=44,D=88;
const int pa[3]={0,0,1},pb[3]={1,2,2};
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
int pc(unsigned x){return __builtin_popcount(x);}
struct Cnt{
 U words=0,color=0,local=0,domfail=0,capfail=0,chainfail=0,parfail=0,gaussfail=0,lamfail=0,full=0,primitive=0,sphere=0,connected=0;
 U att[7]={},pass[7]={},initialCap[5]={};
};
struct G{
 const Shape&s;const vector<int>&len,&st0;string w;int p,NC,A,R,rk;
 int which[D],bv[D],wt[D],base[D],seg[E],in[Q][2],out[Q][2],en=0,bo[4],bi[4],end[8],rm[D],tm[D],jm[D],om[D],comp[Q];
 vector<int>vis[T],dd[T],adj[T][T];int deg[T][T]={};
 struct State{
  int8_t f[D],v[D],B[7],ch1[14],ch2[14],other[14],isgn[14];U par=0;
 };State S[T][16];
 uint16_t trans[D][D]={},compat[T][T][16];
 int closedRole[11],CR=0,parBit[14][14],parN=0;
 struct Cap{int mask,a,b;uint16_t rel[16]={};};vector<Cap>caps;int bestCap[64]={};
 struct C2{int c,a,b;vector<uint8_t>opt[16][16];};vector<C2> ctwo;
 struct Paths{uint8_t h[D],t[D],m[D],l[D],r[D],y[D],j[D],o[D];int excess=0,faces=0,n2=0;};Paths init;
 int add(int k){assert(en<E);seg[en]=k;return 2*en++;}
 G(const Shape&ss,const vector<int>&ll,const vector<int>&st,string W):s(ss),len(ll),st0(st),w(move(W)),p(s.p),NC(s.C.size()),A(2+NC),R(2*A){
  assert(NC<=5&&NC>=3&&A<=7&&R<=14);fill(which,which+D,-2);fill(bv,bv+D,-1);fill(base,base+D,-1);fill(end,end+8,-1);fill(rm,rm+D,0);fill(tm,tm+D,0);fill(jm,jm+D,0);fill(om,om+D,0);
  for(int i=0;i<14;i++)for(int j=0;j<14;j++)parBit[i][j]=-1;closedRole[CR++]=0;for(int r=4;r<R;r++)closedRole[CR++]=r;
  for(int i=0;i<CR;i++)for(int j=i+1;j<CR;j++)parBit[closedRole[i]][closedRole[j]]=parBit[closedRole[j]][closedRole[i]]=parN++;
  assert(parN<=55);
  auto fix=[&](int d,int v){which[d]=-1;bv[d]=v;wt[d]=jm[d]=(v>=22);};
  auto vmark=[&](int d,int q){which[d]=w[q]-'0';wt[d]=1;tm[d]=1<<which[d];};
  for(int c=0;c<A;c++)for(int q=st0[c];q<st0[c]+len[c];q++){comp[q]=c;vis[w[q]-'0'].push_back(q);}
  vector<int>rem;for(int j=1;j<4;j++)if(j!=p)rem.push_back(j);
  int segbase=0;for(int c=0;c<A;c++){
   int k=st0[c],n=len[c];bool cl=c>=2;
   for(int r=0;r<2;r++){
    if(!cl){int v0=c?(r?22+rem[0]:18+rem[0]):(r?22:18),v1=c?(r?18+rem[1]:22+rem[1]):(r?22+p:18+p);
     for(int j=0;j<=n;j++){int d=add(segbase+j);if(!j){fix(d,v0);end[v0-18]=d;}else{out[k+j-1][r]=d;vmark(d,k+j-1);}
       if(j==n){fix(d+1,v1);end[v1-18]=d+1;}else{in[k+j][r]=d+1;vmark(d+1,k+j);}}
    }else for(int j=0;j<n;j++){int q=k+j,z=k+(j+1)%n,d=add(segbase+j);out[q][r]=d;in[z][r]=d+1;vmark(d,q);vmark(d+1,z);}
   }segbase+=n+!cl;
  }assert(segbase==20);
  for(int i=0;i<4;i++){int d=add(-1);bo[i]=d;bi[(i+1)%4]=d+1;fix(d,18+i);fix(d+1,18+(i+1)%4);rm[d+1]=1<<i;om[d]=1;}
  assert(en==E);
  for(int i=0;i<4;i++){base[bo[i]^1]=end[i];base[end[i]^1]=bi[i];base[bi[i]^1]=bo[i];base[end[i+4]^1]=end[i+4];}
  for(int d=0;d<D;d++){assert(which[d]>=-1);if(which[d]>=0)dd[which[d]].push_back(d);}
  for(int d=0;d<D;d++)if(which[d]>=0&&which[d^1]>=0){int a=which[d^1],b=which[d];assert(a!=b);adj[a][b].push_back(d);deg[a][b]++;}
  for(int y=0;y<T;y++){assert(vis[y].size()==3);for(int m=0;m<8;m++){
   struct Ray{int o,i,di,sign,role,q;};vector<Ray>a[3];int B[7]={};
   for(int j=0;j<3;j++){int q=vis[y][j],u=pa[j],v=pb[j];if(m>>j&1)swap(u,v);int c=comp[q],di=3-u-v,sign=(c?1:-1)*sg(u,v);B[c]+=sg(u,v);
    a[u].push_back({out[q][0],in[q][0],di,sign,2*c,q});a[v].push_back({out[q][1],in[q][1],di,sign,2*c+1,q});}
   for(int det=0;det<2;det++){
    int z=m+8*det;auto&t=S[y][z];copy(B,B+7,t.B);fill(t.ch1,t.ch1+14,-1);fill(t.ch2,t.ch2+14,-1);fill(t.other,t.other+14,-1);fill(t.isgn,t.isgn+14,0);t.par=0;
    for(int v=0;v<3;v++){assert(a[v].size()==2);auto x=a[v][0],b=a[v][1];assert(x.di!=b.di&&x.di!=v&&b.di!=v);
     int dir=sg(x.di,b.di)*x.sign*b.sign*(det?-1:1);
     if(x.role==b.role){assert(t.ch1[x.role]<0);t.ch1[x.role]=min(x.q,b.q);t.ch2[x.role]=max(x.q,b.q);}
     else if(parBit[x.role][b.role]>=0)t.par^=U(1)<<parBit[x.role][b.role];
     if(x.role>=4&&len[x.role/2]==2){assert(t.other[x.role]<0);t.other[x.role]=b.role;t.isgn[x.role]=dir;}
     if(b.role>=4&&len[b.role/2]==2){assert(t.other[b.role]<0);t.other[b.role]=x.role;t.isgn[b.role]=-dir;}
     int RR[4]={x.o,b.o,x.i,b.i};if(dir<0)swap(RR[1],RR[3]);
     for(int i=0;i<4;i++){int d=RR[i],e=RR[(i+1)%4];t.v[d]=3*y+v;t.f[d^1]=e;trans[d^1][e]|=1<<z;}
    }
   }
  }}
  // Exact C2 local signed winding/laminar necessary mask, genuine role indices.
  for(int c=2;c<A;c++)if(len[c]==2){
   C2 z;z.c=c;z.a=w[st0[c]]-'0';z.b=w[st0[c]+1]-'0';assert(z.a!=z.b);
   for(int x=0;x<16;x++)for(int y=0;y<16;y++){
    auto U=wind(S[z.a][x],S[z.b][y],2*c),V=wind(S[z.a][x],S[z.b][y],2*c+1);auto&O=z.opt[x][y];
    for(auto[m,s]:U)for(auto[n,t]:V)if(s==t&&nest(m,n))O.push_back(m+16*n);
    sort(O.begin(),O.end());O.erase(unique(O.begin(),O.end()),O.end());
   }ctwo.push_back(move(z));
  }
  for(int a=0;a<T;a++)for(int b=0;b<T;b++)for(int x=0;x<16;x++)compat[a][b][x]=65535;
  for(int a=0;a<T;a++)for(int b=a+1;b<T;b++){
   for(int x=0;x<16;x++){unsigned bad=0;for(int d:adj[a][b]){int e=S[a][x].f[d];if(which[e^1]==b){unsigned m=trans[e][d];if(m)assert((d>>1)!=(e>>1)&&seg[d>>1]!=seg[e>>1]);bad|=m;}}
    for(auto&z:ctwo)if((z.a==a&&z.b==b)||(z.a==b&&z.b==a)){for(int y=0;y<16;y++)if((z.a==a?z.opt[x][y]:z.opt[y][x]).empty())bad|=1<<y;}
    compat[a][b][x]=65535^bad;
   }
   for(int y=0;y<16;y++){unsigned m=0;for(int x=0;x<16;x++)if(compat[a][b][x]>>y&1)m|=1<<x;compat[b][a][y]=m;}
  }
  for(int i=0;i<4;i++){int d=bo[i]^1,ra=end[i],rb=end[(i+1)%4]^1,a=which[ra^1],b=which[rb];assert(base[d]==ra&&base[rb]==d&&a>=0&&b>=0);if(a==b)continue;Cap z;z.mask=1<<i;z.a=a;z.b=b;bool any=false;for(int x=0;x<16;x++){int e=S[a][x].f[ra];if(which[e^1]==b)z.rel[x]=trans[e][rb];any|=(z.rel[x]!=0);}if(any)caps.push_back(z);}
  for(int i=0;i<2;i++){int i2=(i+2)%4,i3=(i+3)%4,i1=(i+1)%4;int ra=end[i],rb=end[i3]^1,rc=end[i2],rd=end[i1]^1,a=which[ra^1],b=which[rc^1];if(a==b||which[rb]!=a||which[rd]!=b)continue;Cap z;z.mask=(1<<i)|(1<<i2);z.a=a;z.b=b;unsigned x=trans[ra][rb],y=trans[rc][rd];if(x&&y){for(int k=0;k<16;k++)if(x>>k&1)z.rel[k]=y;caps.push_back(z);}}
  for(int m=0;m<(1<<(int)caps.size());m++){int v=0,n=0;bool ok=true;for(int c=0;c<(int)caps.size();c++)if(m>>c&1){if(v&caps[c].mask)ok=false;v|=caps[c].mask;n++;}if(ok)bestCap[m]=n;else for(int c=0;c<(int)caps.size();c++)if(m>>c&1)bestCap[m]=max(bestCap[m],bestCap[m^(1<<c)]);}
  for(int d=0;d<D;d++){init.h[d]=init.t[d]=d;init.m[d]=wt[d];init.l[d]=1;init.r[d]=rm[d];init.y[d]=tm[d];init.j[d]=jm[d];init.o[d]=om[d];}
  for(int d=0;d<D;d++)if(base[d]>=0){bool ok=link(init,d,base[d],4);assert(ok);}
 }
 static bool nest(int a,int b){return (a&b)==a||(a&b)==b;}
 static bool lam(int a,int b){return !(a&b)||nest(a,b);}
 static bool lmatch(int a,int b){return lam(a&15,b&15)&&lam(a&15,b>>4)&&lam(a>>4,b&15)&&lam(a>>4,b>>4);}
 vector<pair<int,int>> wind(const State&a,const State&b,int role)const{
  int n[14]={},z[14]={};int x=a.other[role],y=b.other[role];assert(x>=0&&y>=0);n[x]++;n[y]++;z[x]+=a.isgn[role];z[y]+=b.isgn[role];
  vector<pair<int,int>>V;
  if(z[0])return V;for(int r=4;r<R;r++)if(z[r])return V;
  for(int m:{3,5,6,9,10,12,15})for(int d:{-1,1}){
   int p0=m&1,p1=(m>>1)&1,e0=(m>>2)&1,e1=(m>>3)&1;
   if(z[1]!=d*(p1-p0)||z[2]!=d*e0||z[3]!=-d*e1)continue;
   if(e0+e1){if(n[2]!=e0||n[3]!=e1||n[1]!=(p0!=p1)||n[0])continue;}
   else if(*max_element(n,n+R)!=2)continue;
   V.emplace_back(m,d*(p1-p0+e0+e1));
  }return V;
 }

 bool checkLam(const int*cur)const{
  const vector<uint8_t>* possible[3];int np=0;
  for(auto& c:ctwo)if(cur[c.a]>=0&&cur[c.b]>=0){
   assert(np<3);possible[np++]=&c.opt[cur[c.a]][cur[c.b]];
  }
  if(np==0)return true;
  if(np==1)return !possible[0]->empty();
  for(int a:*possible[0])for(int b:*possible[1])if(lmatch(a,b)){
   if(np==2)return true;
   for(int c:*possible[2])if(lmatch(a,c)&&lmatch(b,c))return true;
  }
  return false;
 }
 int capMax(const unsigned*dom)const{unsigned m=0;for(int c=0;c<(int)caps.size();c++){auto&z=caps[c];for(unsigned x=dom[z.a];x;x&=x-1)if(z.rel[__builtin_ctz(x)]&dom[z.b]){m|=1<<c;break;}}return bestCap[m];}
 static int ex(int w){return max(0,w-4);}
 bool link(Paths&P,int d,int e,int U)const{
  int a=P.h[d],b=P.t[e];assert(P.t[a]==d&&P.h[b]==e);
  if(a==e){assert(b==d);int m=P.m[a],l=P.l[a],r=P.r[a],y=P.y[a],j=P.j[a],o=P.o[a];P.faces++;
   if(o){if(m||l!=4||r||j)return false;}else{if(m<2||m%2)return false;if(m==2){if(j||pc(y)!=2)return false;int k=pc(r);if(k==1){if(l!=4)return false;}else if(k==2){if(l!=6||(r!=5&&r!=10))return false;}else return false;P.n2++;}}
   return P.excess<=2*U&&P.faces<=20&&P.n2<=U;
  }
  P.excess-=ex(P.m[a])+ex(P.m[e]);P.m[a]+=P.m[e];P.excess+=ex(P.m[a]);P.l[a]+=P.l[e];P.r[a]|=P.r[e];P.y[a]|=P.y[e];P.j[a]|=P.j[e];P.o[a]|=P.o[e];P.t[a]=b;P.h[b]=a;return P.excess<=2*U;
 }
 // Actual mutual intersection parity of the real closed ordered members
 // (including P_R closed outside). For any still-variable bit, do not reject.
 bool par(const int*cur,const unsigned*dom)const{
  U fixed=0,variable=0;
  for(int a=0;a<T;a++)if(cur[a]>=0)fixed^=S[a][cur[a]].par;
  else{U o=0,z=~U(0);for(unsigned b=dom[a];b;b&=b-1){U p=S[a][__builtin_ctz(b)].par;o|=p;z&=p;}fixed^=z;variable|=(o^z);}
  return !(fixed&~variable);
 }
 static bool inter(const State&a,const State&b,int r){if(a.ch1[r]<0||b.ch1[r]<0)return false;return (a.ch1[r]<b.ch1[r]&&b.ch1[r]<a.ch2[r])!=(a.ch1[r]<b.ch2[r]&&b.ch2[r]<a.ch2[r]);}
 bool gauss(const int*cur,const unsigned*dom)const{
  for(int k=0;k<CR;k++){int r=closedRole[k];for(int a=0;a<T;a++)if(cur[a]>=0){auto&A=S[a][cur[a]];if(A.ch1[r]<0)continue;int p=0;bool free=false;
   for(int b=0;b<T;b++)if(b!=a){if(cur[b]>=0)p^=inter(A,S[b][cur[b]],r);else{int x=-1;for(unsigned z=dom[b];z;z&=z-1){int q=inter(A,S[b][__builtin_ctz(z)],r);if(x<0)x=q;else if(x!=q){free=true;break;}}if(free)break;assert(x>=0);p^=x;}}
   if(!free&&p)return false;
  }}return true;
 }
 int det(const int*cur,int rm,int cm)const{
  int a[7],b[7],k=0,j=0,pm[7]={0,1,2,3,4,5,6};
  for(int z=0;z<A;z++)if(rm>>z&1)a[k++]=z;
  for(int z=0;z<6;z++)if(cm>>z&1)b[j++]=z;
  assert(k==j);
  int r=0;do{int sign=1,v=1;for(int i=0;i<k;i++){
   v*=S[b[pm[i]]][cur[b[pm[i]]]].B[a[i]];
   for(int l=i+1;l<k;l++)if(pm[l]<pm[i])sign=-sign;
  }r+=sign*v;}while(next_permutation(pm,pm+k));return abs(r);
 }
 bool primitive(const int*cur)const{
  int g=0;for(int r=1;r<(1<<A);r++)if(pc(r)==rk||pc(r)==rk+1)for(int m=0;m<64;m++)if(pc(m)==pc(r)){
   int x=det(cur,r,m);if(pc(r)==rk+1&&x)return false;if(pc(r)==rk)g=gcd(g,x);
  }return g==1;
 }
 void rec(int dep,int*cur,const unsigned*dom,const Paths&P,Cnt&n){
  if(dep==T){n.full++;if(!primitive(cur))return;n.primitive++;if(P.faces!=20||P.excess!=2*P.n2)return;n.sphere++;
   int uf[V];iota(uf,uf+V,0);auto find=[&](int x){while(x!=uf[x])x=uf[x];return x;};auto v=[&](int d){return which[d]<0?bv[d]:(int)S[which[d]][cur[which[d]]].v[d];};for(int e=0;e<E;e++)uf[find(v(2*e))]=find(v(2*e+1));for(int a=1;a<V;a++)if(find(a)!=find(0))return;n.connected++;cout<<"SURVIVE "<<w<<" states ";for(int y=0;y<T;y++)cout<<cur[y]<<",";cout<<" caps "<<P.n2<<"\n";return;
  }
  int y=-1,best=17,near=-1,tot=-1;for(int a=0;a<T;a++)if(cur[a]<0){int k=pc(dom[a]),q=0,d=0;for(int b=0;b<T;b++){d+=deg[a][b];if(cur[b]>=0)q+=deg[a][b];}if(k<best||(k==best&&(q>near||(q==near&&d>tot)))){y=a;best=k;near=q;tot=d;}}
  assert(y>=0&&best>0);
  for(unsigned z=dom[y];z;z&=z-1){int x=__builtin_ctz(z);n.local++;n.att[dep+1]++;unsigned nd[T];copy(dom,dom+T,nd);nd[y]=1<<x;cur[y]=x;bool ok=true;for(int a=0;a<T;a++)if(cur[a]<0){nd[a]&=compat[y][a][x];if(!nd[a])ok=false;}
   if(!ok){n.domfail++;cur[y]=-1;continue;}
   int U=capMax(nd);if(P.excess>2*U||P.n2>U){n.capfail++;cur[y]=-1;continue;}
   if(!par(cur,nd)){n.parfail++;cur[y]=-1;continue;}
   Paths NP=P;for(int d:dd[y])if(!link(NP,d^1,S[y][x].f[d^1],U)){ok=false;break;}
   if(!ok){n.chainfail++;cur[y]=-1;continue;}
   if(!gauss(cur,nd)){n.gaussfail++;cur[y]=-1;continue;}
   if(!checkLam(cur)){n.lamfail++;cur[y]=-1;continue;}
   n.pass[dep+1]++;rec(dep+1,cur,nd,NP,n);cur[y]=-1;
  }
 }
 void solve(Cnt&n,int rr,const vector<array<unsigned,6>>& Z){
  rk=rr;
  for(auto&dom:Z){n.color++;int cur[T];fill(cur,cur+T,-1);n.initialCap[capMax(dom.data())]++;rec(0,cur,dom.data(),init,n);}
 }
};


using P6=array<int,6>;
using Seq=vector<int>;
using Choose=vector<P6>;
vector<P6> permutations(){
 P6 p{0,1,2,3,4,5};vector<P6> a;do{a.push_back(p);}while(next_permutation(p.begin(),p.end()));return a;
}
bool geoLess(const Seq&x,const P6&p,int j,int sign){
 const int n=x.size();for(int i=0;i<n;i++){int y=p[x[(j+sign*i+n)%n]];if(y<x[i])return true;if(y>x[i])return false;}
 return false;
}
bool sameOrbit(const Seq&x,const P6&p){
 const int n=x.size();for(int j=0;j<n;j++)for(int d:{-1,1}){bool yes=true;for(int i=0;i<n;i++)if(p[x[(j+d*i+n)%n]]!=x[i]){yes=false;break;}if(yes)return true;}return false;
}
bool canonical(Seq const&s,Choose const& H){for(auto&p:H)for(int j=0;j<(int)s.size();j++)for(int d:{-1,1})if(geoLess(s,p,j,d))return false;return true;}
Choose stab(Choose const&H,Seq const&s){Choose z;for(auto&p:H)if(sameOrbit(s,p))z.push_back(p);assert(!z.empty());return z;}
struct Profile{vector<Seq>a;Choose H;array<int,6>rem;};
struct ClosedCount{U raw[6]={},can[6]={};};
vector<Profile> closed(const vector<int>&sizes,ClosedCount&cnt){
 vector<Profile> all;auto S=permutations();vector<Seq> word;vector<int> row;
 array<int,6> rem{3,3,3,3,3,3};int sz=sizes.size();
 auto next=[&](auto&& self,int level,const Choose&H,int usedC2)->void{
  if(level==sz){all.push_back({word,H,rem});return;}
  int n=sizes[level];Seq a(n);int idx[6];fill(idx,idx+6,-1);
  auto inner=[&](auto&& make,int j,int bit,int top)->void{
   if(j==n){
    if(a[0]==a[n-1])return;for(int q:row)if(pc(q&bit)&1)return;
    cnt.raw[level]++;
    if(!canonical(a,H))return;
    if(level&&sizes[level-1]==n&&a<word.back())return;
    cnt.can[level]++;word.push_back(a);row.push_back(bit);
    auto K=stab(H,a);self(self,level+1,K,usedC2|(n==2?((1<<a[0])|(1<<a[1])):0));
    row.pop_back();word.pop_back();return;
   }
   for(int y=0;y<6;y++)if(rem[y]&&(level||y<=top+1)&&(idx[y]<0||idx[y]==(j&1))&&(n!=2||!(usedC2>>y&1))){
    int old=idx[y];idx[y]=j&1;rem[y]--;a[j]=y;make(make,j+1,bit^(1<<y),max(top,y));rem[y]++;idx[y]=old;
   }
  };inner(inner,0,0,-1);
 };next(next,0,S,0);return all;
}
struct Pre{U word=0,canonical=0,connected=0,rk[5]={},domain=0;};
struct Gen{
 const Profile&c;const int I,id,NC,A;Shape s;vector<int>len,st;Seq w;
 array<int,6> rem;int par[2][6],pcnt[6]={},ecnt[6]={};
 Pre pre;Cnt n;
 Gen(Profile const&c0,const vector<int>&sz,int id0,int p,int ll):c(c0),I(18-accumulate(sz.begin(),sz.end(),0)),id(id0),NC(sz.size()),A(NC+2),s({p,ll,I-ll,0,sz}),w(I),rem(c.rem){
  for(auto& a:par)fill(begin(a),end(a),-1);
  len={ll,I-ll};st={0,ll};int k=I;for(int x:sz){len.push_back(x);st.push_back(k);k+=x;}assert(k==18);
 }
 bool canon()const{
   for(auto &p:c.H)for(int i=0;i<I;i++){int b=p[w[i]];if(b<w[i])return false;if(b>w[i])break;}
   return true;
 }
 vector<array<unsigned,6>> colors(const string&v,const int*col)const{
   vector<array<unsigned,6>> Z;struct O{int comp,j;};O occ[6][3];int occn[6]={};
   for(int d=0;d<A;d++)for(int j=0;j<len[d];j++){int y=v[st[d]+j]-'0';occ[y][occn[y]++]={d,j};}
   for(int e=0;e<(1<<A);e++){
     bool ok=true;for(int y=0;y<6;y++){assert(occn[y]==3);if(pc(col[y]&e)&1)ok=false;}
     if(!ok)continue;
     for(int x=0;x<(1<<A);x+=2){
       array<unsigned,6>a{};
       for(int y=0;y<6;y++){
         for(int k=0;k<8;k++){
           int vcol[3]={-1,-1,-1};bool good=true;
           for(int j=0;j<3;j++){
             auto [d,l]=occ[y][j];int u=pa[j],v=pb[j];if(k>>j&1)swap(u,v);
             int z=((x>>d)+l)&1,zz=z^(e>>d&1);
             if((vcol[u]>=0&&vcol[u]!=z)||(vcol[v]>=0&&vcol[v]!=zz)){good=false;break;}
             vcol[u]=z;vcol[v]=zz;
           }
           if(good)a[y]|=(1u<<k)|(1u<<(k+8));
         }
         if(!a[y])break;
       }
       if(find(a.begin(),a.end(),0u)==a.end()&&find(Z.begin(),Z.end(),a)==Z.end())Z.push_back(a);
     }
   }
   return Z;
 }
 void result(){
   pre.word++;if(!canon())return;pre.canonical++;
   int col[6]={},p=0,e=0;vector<int> supp(A);
   for(int i=0;i<NC;i++)for(int y:c.a[i]){col[y]^=1<<(i+2);supp[i+2]|=1<<y;}
   for(int i=0;i<6;i++){col[i]^=(pcnt[i]&1)+2*(ecnt[i]&1);if(pcnt[i])p|=1<<i;if(ecnt[i])e|=1<<i;}
   supp[0]=p;supp[1]=e;if(!connected(supp))return;pre.connected++;
   int rk=binaryRank(col,A);assert(rk>=1&&rk<=4);pre.rk[rk]++;
   string v;for(int y:w)v+='0'+y;for(auto&a:c.a)for(int y:a)v+='0'+y;
   auto Z=colors(v,col);if(Z.empty())return;pre.domain++;n.words++;
   G g(s,len,st,v);g.solve(n,rk,Z);
 }
 void rec(int i){
   if(i==I){result();return;}
   int d=i>=s.P,j=(i-(d?s.P:0))&1;
   for(int y=0;y<6;y++)if(rem[y]&&(par[d][y]<0||par[d][y]==j)){
     rem[y]--;int old=par[d][y];par[d][y]=j;w[i]=y;(d?ecnt:pcnt)[y]++;
     rec(i+1);
     (d?ecnt:pcnt)[y]--;par[d][y]=old;rem[y]++;
   }
 }
 void show(){
  cout<<"ROW "<<id<<" ";for(auto&a:c.a){for(int y:a)cout<<y;cout<<",";}cout<<" p "<<s.p<<" P "<<s.P<<" words "<<pre.word<<" canonical "<<pre.canonical
      <<" conn "<<pre.connected<<" rank "<<pre.rk[1]<<","<<pre.rk[2]<<","<<pre.rk[3]<<","<<pre.rk[4]<<" domains "<<pre.domain<<","<<n.color
      <<" full "<<n.full<<" prim "<<n.primitive<<" sphere "<<n.sphere<<" actualconn "<<n.connected
      <<" fails "<<n.domfail<<","<<n.capfail<<","<<n.chainfail<<","<<n.parfail<<","<<n.gaussfail<<","<<n.lamfail<<" partial ";
  for(int j=1;j<7;j++)cout<<n.pass[j]<<"/"<<n.att[j]<<",";
  cout<<"\n";
 }
};
vector<vector<int>> rosters(){
 vector<vector<int>>r;vector<int>v;
 auto run=[&](auto&&self,int left,int low,int n2)->void{
  if(v.size()>=3)r.push_back(v);
  for(int i=low;i<=left;i+=2)if(i!=2||n2<3){v.push_back(i);self(self,left-i,i,n2+(i==2));v.pop_back();}
 };run(run,16,2,0);return r;
}
int main(int argc,char**argv){
 auto R=rosters();assert(R.size()==30);
 int only=argc>1?atoi(argv[1]):-1,z=argc>2?atoi(argv[2]):-1,pp=argc>3?atoi(argv[3]):0,ll=argc>4?atoi(argv[4]):0;
 for(int r=0;r<(int)R.size();r++)if(only<0||r==only){auto&s=R[r];ClosedCount C;auto v=closed(s,C);int N=18-accumulate(s.begin(),s.end(),0);
  cout<<"CLOSED "<<r<<" ";for(int x:s)cout<<x<<",";cout<<" "<<v.size()<<" ";
  for(int j=0;j<(int)s.size();j++)cout<<C.raw[j]<<"/"<<C.can[j]<<",";cout<<"\n";cout.flush();
  for(int i=0;i<(int)v.size();i++)if(z<0||z==i)for(int p:{1,2,3})if(!pp||p==pp)for(int P=1;P<N;P++)if((P&1)==(p==2)&&(!ll||ll==P)){
    Gen g(v[i],s,i,p,P);g.rec(0);g.show();
  }
 }
}

