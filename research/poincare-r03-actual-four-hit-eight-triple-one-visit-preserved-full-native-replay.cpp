// R664 actual t8 rank-two one-visit preserved interval, genuine opposite-cap reflection full native.
#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
const int Q=24,T=8,V=32,E=56,D=112;
const int pa[3]={0,0,1},pb[3]={1,2,2};
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
int pc(unsigned x){return __builtin_popcount(x);}
struct Counts{
 U generated=0,words=0,mode=0,local=0,domfail=0,capfail=0,chainfail=0,gaussfail=0,full=0,primitive=0,sphere=0,connected=0;
 U attempt[9]={},pass[9]={},initialCap[5]={};
};
struct Word{string p,e;int a=-1,h,B,rad;array<int,7>q1{},q2{};};
vector<string> parityWords(vector<int> singles,vector<int> fresh){
 vector<string> R;array<int,8>remaining{};for(int z:singles)remaining[z]=1;for(int z:fresh)remaining[z]=3;int n=singles.size()+3*fresh.size();string s;
 auto gen=[&](auto&&self,int next)->void{
  if((int)s.size()==n){R.push_back(s);return;}
  for(int z:singles)if(remaining[z]){remaining[z]--;s+=char('0'+z);self(self,next);s.pop_back();remaining[z]++;}
  for(int j=0;j<=next&&j<(int)fresh.size();j++){int z=fresh[j];if(remaining[z]){remaining[z]--;s+=char('0'+z);self(self,next+(j==next));s.pop_back();remaining[z]++;}}
 };gen(gen,0);return R;
}
vector<Word> words(int h,int B){
 int m=(7-h)/2;vector<int> singles[2],fresh[2];for(int y=0;y<h;y++)singles[y%2].push_back(y);
 for(int i=0;i<m;i++){fresh[0].push_back(h+i);fresh[1].push_back(h+m+i);}
 auto E=parityWords(singles[0],fresh[0]),O=parityWords(singles[1],fresh[1]);
 const int nE[4]={2800,560,120,24},nO[4]={280,70,20,6};assert(E.size()==nE[(h-1)/2]&&O.size()==nO[(h-1)/2]);
 string pref;for(int i=0;i<h;i++)pref+=char('0'+i);pref+='7';for(int i=h-1;i>=0;i--)pref+=char('0'+i);pref+='7';
 vector<Word> R;R.reserve(E.size()*O.size());
 for(auto&e:E)for(auto&o:O){string W=pref;for(int j=0;j<(int)e.size();j++){W+=e[j];if(j<(int)o.size())W+=o[j];}assert(W.size()==23);
  Word w;w.p="7";w.e=W;w.h=h;w.B=B;w.q1.fill(-1);w.q2.fill(-1);auto pos=[&](int j){return 1+(B?22-j:j);};
  w.rad=pos(2*h+1);for(int z=0;z<h;z++){w.q1[z]=min(pos(z),pos(2*h-z));w.q2[z]=max(pos(z),pos(2*h-z));}
  if(B)reverse(w.e.begin(),w.e.end());R.push_back(move(w));
 }
 return R;
}
struct Graph{
 Word w;int p,L;string W;
 int which[D],bv[D],wt[D],base[D],seg[E],in[Q][2],out[Q][2],en=0,bo[4],bi[4],end[8],rm[D],tm[D],jm[D],om[D];
 int comp[Q],pn[T]={};vector<int> vis[T],dd[T];
 vector<int> adj[T][T];int deg[T][T]={};
 struct State{
  int8_t f[D],v[D];int8_t bp,be,shared=-1,radpos=-1; // shared M role: -1 none, 0/1 same, 2 different
  int8_t c1[4],c2[4],csign[4];
 };
 State st[T][16];
 uint16_t trans[D][D]={},compat[T][T][16];
 struct Cap{int mask,a,b;uint16_t rel[16]={};};vector<Cap> caps;
 int bestCap[64]={};
 struct Paths{
  uint8_t h[D],t[D],m[D],l[D],r[D],y[D],j[D],o[D];
  int excess=0,faces=0,n2=0;
 };
 Paths init;
 int add(int s){assert(en<E);seg[en]=s;return 2*en++;}
 Graph(Word w_,int p_):w(move(w_)),p(p_),L(w.p.size()),W(w.p+w.e){
  fill(which,which+D,-2);fill(bv,bv+D,-1);fill(base,base+D,-1);fill(end,end+8,-1);fill(rm,rm+D,0);fill(tm,tm+D,0);fill(jm,jm+D,0);fill(om,om+D,0);
  auto fixed=[&](int d,int v){which[d]=-1;bv[d]=v;wt[d]=v>=28;jm[d]=(v>=28);};
  for(int j=0;j<Q;j++){int y=W[j]-'0';vis[y].push_back(j);comp[j]=(j>=L);pn[y]+=(j<L);}
  vector<int> rem;for(int x=1;x<4;x++)if(x!=p)rem.push_back(x);
  for(int c=0;c<2;c++)for(int r=0;r<2;r++){
   int k=c?L:0,n=c?Q-L:L;
   int v0=c?(r?28+rem[0]:24+rem[0]):(r?28:24);
   int v1=c?(r?24+rem[1]:28+rem[1]):(r?28+p:24+p);
   for(int j=0;j<=n;j++){int d=add((c?L+1:0)+j);
    if(!j){fixed(d,v0);end[v0-24]=d;}else{out[k+j-1][r]=d;which[d]=W[k+j-1]-'0';wt[d]=1;tm[d]=1<<which[d];}
    if(j==n){fixed(d+1,v1);end[v1-24]=d+1;}else{in[k+j][r]=d+1;which[d+1]=W[k+j]-'0';wt[d+1]=1;tm[d+1]=1<<which[d+1];}
   }
  }
  for(int j=0;j<4;j++){int d=add(-1);bo[j]=d;bi[(j+1)%4]=d+1;fixed(d,24+j);fixed(d+1,24+(j+1)%4);rm[d+1]=1<<j;om[d]=1;}
  assert(en==E);
  for(int j=0;j<4;j++){base[bo[j]^1]=end[j];base[end[j]^1]=bi[j];base[bi[j]^1]=bo[j];base[end[j+4]^1]=end[j+4];}
  for(int d=0;d<D;d++){assert(which[d]>=-1);if(which[d]>=0)dd[which[d]].push_back(d);}
  for(int d=0;d<D;d++)if(which[d]>=0&&which[d^1]>=0){int b=which[d],a=which[d^1];assert(a!=b);adj[a][b].push_back(d);deg[a][b]++;}
  for(int y=0;y<T;y++)for(int m=0;m<8;m++){
   struct Ray{int o,i,di,sign,role,q;};vector<Ray> a[3];int B[2]={};
   for(int j=0;j<3;j++){int q=vis[y][j],u=pa[j],v=pb[j];if(m>>j&1)swap(u,v);int c=comp[q],di=3-u-v,sign=(c?1:-1)*sg(u,v);B[c]+=sg(u,v);
    a[u].push_back({out[q][0],in[q][0],di,sign,2*c,q});a[v].push_back({out[q][1],in[q][1],di,sign,2*c+1,q});}
   for(int det=0;det<2;det++){
    int z=m+8*det;auto&s=st[y][z];s.bp=B[0];s.be=B[1];s.shared=-1;s.radpos=-1;fill(s.c1,s.c1+4,-1);fill(s.c2,s.c2+4,-1);fill(s.csign,s.csign+4,-1);
    for(int v=0;v<3;v++){assert(a[v].size()==2);auto x=a[v][0],b=a[v][1];assert(x.di!=b.di&&x.di!=v&&b.di!=v);
     if(x.role==b.role){assert(s.c1[x.role]<0);s.c1[x.role]=min(x.q,b.q);s.c2[x.role]=max(x.q,b.q);}
     if(y==7&&comp[x.q]==1&&comp[b.q]==1){assert(s.shared<0);s.shared=(x.role==b.role?x.role%2:2);}
     if(y==7&&(x.role==0||b.role==0)&&(x.role>=2||b.role>=2))s.radpos=x.role==0?b.q:x.q;
     int dir=sg(x.di,b.di)*x.sign*b.sign*(det?-1:1);if(x.role==b.role)s.csign[x.role]=dir<0;int R[4]={x.o,b.o,x.i,b.i};if(dir<0)swap(R[1],R[3]);
     for(int i=0;i<4;i++){int d=R[i],e=R[(i+1)%4];s.v[d]=3*y+v;s.f[d^1]=e;trans[d^1][e]|=1<<z;}
    }
   }
  }
  for(int a=0;a<T;a++)for(int b=0;b<T;b++)for(int x=0;x<16;x++)compat[a][b][x]=65535;
  for(int a=0;a<T;a++)for(int b=a+1;b<T;b++)if(!adj[a][b].empty()){
   for(int x=0;x<16;x++){unsigned bad=0;for(int d:adj[a][b]){int e=st[a][x].f[d];assert(which[e]==a);if(which[e^1]==b){unsigned mask=trans[e][d];if(mask){assert((d>>1)!=(e>>1)&&seg[d>>1]!=seg[e>>1]);bad|=mask;}}}compat[a][b][x]=65535^bad;}
   for(int y=0;y<16;y++){unsigned mask=0;for(int x=0;x<16;x++)if(compat[a][b][x]>>y&1)mask|=1<<x;compat[b][a][y]=mask;}
  }
  // Four possible one-rim caps, then the two opposite-rim wedge caps.
  for(int i=0;i<4;i++){
   int d=bo[i]^1,ra=end[i],rb=end[(i+1)%4]^1,a=which[ra^1],b=which[rb];
   assert(base[d]==ra&&base[rb]==d&&a>=0&&b>=0);
   if(a==b)continue;Cap z;z.mask=1<<i;z.a=a;z.b=b;bool any=false;
   for(int x=0;x<16;x++){int e=st[a][x].f[ra];if(which[e^1]==b)z.rel[x]=trans[e][rb];any|=(z.rel[x]!=0);}
   if(any)caps.push_back(z);
  }
  for(int i=0;i<2;i++){
   int i2=(i+2)%4,i3=(i+3)%4,i1=(i+1)%4;
   int ra=end[i],rb=end[i3]^1,rc=end[i2],rd=end[i1]^1,a=which[ra^1],b=which[rc^1];
   if(a==b||which[rb]!=a||which[rd]!=b)continue;Cap z;z.mask=(1<<i)|(1<<i2);z.a=a;z.b=b;
   unsigned x=trans[ra][rb],y=trans[rc][rd];if(x&&y){for(int k=0;k<16;k++)if(x>>k&1)z.rel[k]=y;caps.push_back(z);}
  }
  assert(caps.size()<=6);
  for(int m=0;m<(1<<(int)caps.size());m++){int v=0,n=0;bool ok=true;for(int c=0;c<(int)caps.size();c++)if(m>>c&1){if(v&caps[c].mask)ok=false;v|=caps[c].mask;n++;}if(ok)bestCap[m]=n;else for(int c=0;c<(int)caps.size();c++)if(m>>c&1)bestCap[m]=max(bestCap[m],bestCap[m^(1<<c)]);}
  for(int d=0;d<D;d++){init.h[d]=init.t[d]=d;init.m[d]=wt[d];init.l[d]=1;init.r[d]=rm[d];init.y[d]=tm[d];init.j[d]=jm[d];init.o[d]=om[d];}
  for(int d=0;d<D;d++)if(base[d]>=0){bool ok=link(init,d,base[d],4);assert(ok);}
 }
 int capMax(const unsigned*dom)const{
  unsigned m=0;for(int c=0;c<(int)caps.size();c++){auto&z=caps[c];for(unsigned x=dom[z.a];x;x&=x-1)if(z.rel[__builtin_ctz(x)]&dom[z.b]){m|=1<<c;break;}}return bestCap[m];
 }
 static int ex(int w){return max(0,w-4);}
 bool link(Paths&P,int d,int e,int U)const{
  int a=P.h[d],b=P.t[e];assert(P.t[a]==d&&P.h[b]==e);
  if(a==e){assert(b==d);int m=P.m[a],l=P.l[a],r=P.r[a],y=P.y[a],j=P.j[a],o=P.o[a];P.faces++;
   if(o){if(m||l!=4||r||j)return false;}
   else {if(m<2||m%2)return false;if(m==2){if(j||pc(y)!=2)return false;int k=pc(r);if(k==1){if(l!=4)return false;}else if(k==2){if(l!=6||(r!=5&&r!=10))return false;}else return false;P.n2++;}}
   return P.excess<=2*U&&P.faces<=26&&P.n2<=U;
  }
  P.excess-=ex(P.m[a])+ex(P.m[e]);P.m[a]+=P.m[e];P.excess+=ex(P.m[a]);P.l[a]+=P.l[e];P.r[a]|=P.r[e];P.y[a]|=P.y[e];P.j[a]|=P.j[e];P.o[a]|=P.o[e];P.t[a]=b;P.h[b]=a;
  return P.excess<=2*U;
 }
 bool inter(const State&a,const State&b)const{if(a.c1[0]<0||b.c1[0]<0)return false;return (a.c1[0]<b.c1[0]&&b.c1[0]<a.c2[0])!=(a.c1[0]<b.c2[0]&&b.c2[0]<a.c2[0]);}
 bool gauss(const int*cur,const unsigned*dom)const{
  for(int a=0;a<T;a++)if(cur[a]>=0){auto&A=st[a][cur[a]];if(A.c1[0]<0)continue;int p=0;bool free=false;
   for(int b=0;b<T;b++)if(b!=a){if(cur[b]>=0)p^=inter(A,st[b][cur[b]]);else{int x=-1;for(unsigned z=dom[b];z;z&=z-1){int q=inter(A,st[b][__builtin_ctz(z)]);if(x<0)x=q;else if(x!=q){free=true;break;}}if(free)break;assert(x>=0);p^=x;}}
   if(!free&&p)return false;
  }return true;
 }
 bool primitive(const int*cur)const{
  int g=0;for(int a=0;a<T;a++)for(int b=a+1;b<T;b++){auto&A=st[a][cur[a]];auto&B=st[b][cur[b]];g=gcd(g,abs(A.bp*B.be-A.be*B.bp));}
  return w.a<0?g==1:g==0;
 }
 void rec(int dep,int*cur,const unsigned*dom,const Paths&P,Counts&n,int mode){
  if(dep==T){n.full++;if(!primitive(cur))return;n.primitive++;if(P.faces!=26||P.excess!=2*P.n2)return;n.sphere++;
   int uf[V];iota(uf,uf+V,0);auto find=[&](int x){while(x!=uf[x])x=uf[x];return x;};auto v=[&](int d){return which[d]<0?bv[d]:(int)st[which[d]][cur[which[d]]].v[d];};for(int e=0;e<E;e++)uf[find(v(2*e))]=find(v(2*e+1));for(int a=1;a<V;a++)if(find(a)!=find(0))return;n.connected++;
   cout<<"SURVIVE "<<p<<" "<<w.p<<" "<<w.e<<" "<<mode<<" ";for(int i=0;i<T;i++)cout<<cur[i]<<",";cout<<" caps "<<P.n2<<"\n";return;
  }
  int y=-1,best=17,near=-1,tot=-1;for(int a=0;a<T;a++)if(cur[a]<0){int k=pc(dom[a]),q=0,d=0;for(int b=0;b<T;b++){d+=deg[a][b];if(cur[b]>=0)q+=deg[a][b];}if(k<best||(k==best&&(q>near||(q==near&&d>tot)))){y=a;best=k;near=q;tot=d;}}
  assert(y>=0&&best>0);
  for(unsigned z=dom[y];z;z&=z-1){int x=__builtin_ctz(z);n.local++;n.attempt[dep+1]++;unsigned nd[T];copy(dom,dom+T,nd);nd[y]=1<<x;cur[y]=x;bool ok=true;for(int a=0;a<T;a++)if(cur[a]<0){nd[a]&=compat[y][a][x];if(!nd[a])ok=false;}
   if(!ok){n.domfail++;cur[y]=-1;continue;}
   int U=capMax(nd);if(P.excess>2*U||P.n2>U){n.capfail++;cur[y]=-1;continue;}
   Paths NP=P;for(int d:dd[y])if(!link(NP,d^1,st[y][x].f[d^1],U)){ok=false;break;}
   if(!ok){n.chainfail++;cur[y]=-1;continue;}
   if(!gauss(cur,nd)){n.gaussfail++;cur[y]=-1;continue;}
   n.pass[dep+1]++;rec(dep+1,cur,nd,NP,n,mode);cur[y]=-1;
  }
 }
 void run(Counts&n,int mode){
  unsigned dom[T];fill(dom,dom+T,0);int br=2+w.B;
  for(int y=0;y<T;y++){
   for(int z=0;z<16;z++){auto&s=st[y][z];bool ok=true;
    if(y==7)ok=(s.be==0&&s.shared==1-w.B&&s.radpos==w.rad);
    if(y<w.h)ok&=(s.c1[br]==w.q1[y]&&s.c2[br]==w.q2[y]&&s.csign[br]==mode);
    if(ok)dom[y]|=1<<z;
   }
   if(!dom[y])return;
  }
  n.mode++;n.initialCap[capMax(dom)]++;int cur[T];fill(cur,cur+T,-1);rec(0,cur,dom,init,n,mode);
 }

};
int main(int argc,char**argv){
 int h=argc>1?atoi(argv[1]):1,B=argc>2?atoi(argv[2]):0;assert(h>=1&&h<=7&&h%2&&B>=0&&B<=1);
 auto W=words(h,B);int lo=argc>3?atoi(argv[3]):0,hi=argc>4?atoi(argv[4]):W.size();assert(lo>=0&&lo<hi&&hi<=(int)W.size());Counts n;
 for(int j=lo;j<hi;j++){n.generated++;n.words++;Graph g(move(W[j]),2);for(int m=0;m<2;m++)g.run(n,m);}
 cout<<"TOTAL "<<h<<" "<<B<<" "<<lo<<" "<<hi<<" gen "<<n.generated<<" modes "<<n.mode<<" local "<<n.local<<" domfail "<<n.domfail<<" capfail "<<n.capfail<<" chainfail "<<n.chainfail<<" gaussfail "<<n.gaussfail<<" full "<<n.full<<" primitive "<<n.primitive<<" sphere "<<n.sphere<<" connected "<<n.connected<<" initCap ";for(int x=0;x<=4;x++)cout<<n.initialCap[x]<<",";cout<<" partial ";for(int x=1;x<=8;x++)cout<<n.pass[x]<<"/"<<n.attempt[x]<<",";cout<<"\n";
}

