// R657 pilot: actual E-positive two-interval t6 necessary ribbon solver.
// Positive P,E, genuine connected root, no positive closed list.
// Rank1 modes and full rank words; exact cap-domain bound and incremental path excess.
#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
const int Q=18,T=6,V=26,E=44,D=88;
const int pa[3]={0,0,1},pb[3]={1,2,2};
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
int pc(unsigned x){return __builtin_popcount(x);}
struct Counts{
 U generated=0,words=0,mode=0,local=0,domfail=0,capfail=0,chainfail=0,gaussfail=0,full=0,primitive=0,sphere=0,connected=0;
 U attempt[7]={},pass[7]={},initialCap[5]={};
};
struct Word{string p,e;int a=-1,j=0;vector<int> ap,mp;}; // active rank1 A identity (0=P,1=E), j=k/2
vector<string> fullSeq;
void genFull(string s,array<int,3> n,int top){if(s.size()==9){fullSeq.push_back(s);return;}for(int x=0;x<=min(2,top+1);x++)if(n[x]<3){auto a=n;a[x]++;genFull(s+char('0'+x),a,max(top,x));}}
vector<string> genPerm(string s){sort(s.begin(),s.end());vector<string> v;do{v.push_back(s);}while(next_permutation(s.begin(),s.end()));return v;}
vector<string> aPerm(int j){
 string s;for(int x=0;x<3;x++)s+=string(x<j?1:3,char('0'+x));
 vector<string> re;for(auto&w:genPerm(s)){
  int m1=-1,m3=j-1;bool ok=true;for(char c:w){int x=c-'0';if(x<j){if(x==m1+1)m1++;else if(x>m1)ok=false;}else{if(x==m3+1)m3++;else if(x>m3)ok=false;}}if(ok)re.push_back(w);
 }assert(re.size()==(j==1?70:j==2?10:1));return re;
}
vector<Word> wordsRank1(int j,int a){
 vector<Word> W;auto AP=aPerm(j);vector<int> doubled;for(int k=0;k<j;k++)doubled.push_back(k);for(int k=0;k<j;k++)doubled.push_back(3+k);
 for(auto&u:AP)for(auto&v:AP){string A;for(int i=0;i<(int)u.size();i++){A+=u[i];A+=char(v[i]+3);}
  for(int m=0;m<(1<<(2*j));m++)if(pc(m)==j){string x,y;for(int i=0;i<2*j;i++){auto&r=(m>>i&1)?x:y;r+=string(2,char('0'+doubled[i]));}
   for(auto&h:genPerm(x))for(auto&k:genPerm(y)){string M;for(int i=0;i<(int)h.size();i++){M+=h[i];M+=k[i];}
    Word w;w.p=a?M:A;w.e=a?A:M;w.a=a;w.j=j;w.ap.assign(T,-1);w.mp.assign(T,-1);for(int i=0;i<(int)A.size();i++)w.ap[A[i]-'0']=i&1;for(int i=0;i<(int)M.size();i++)w.mp[M[i]-'0']=i&1;W.push_back(move(w));
   }
  }
 }assert(W.size()==(j==1?9800:j==2?21600:162000));return W;
}
vector<Word> wordsFull(int L,int off){
 vector<Word> W;W.reserve(78400);for(auto&x:fullSeq)for(auto&y:fullSeq){Word w;int k[2]={};for(int i=0;i<18;i++){int b=i<L?i%2:(i-L+off)%2;char c=b?char(y[k[1]++]+3):x[k[0]++];(i<L?w.p:w.e)+=c;}assert(k[0]==9&&k[1]==9);W.push_back(move(w));}assert(W.size()==78400);return W;
}
// Marked rank1 mode: homogeneous rho0, homogeneous rho+2, homogeneous rho-2,
// mixed eta=1 with affine global offset 0 or1. Fullrank mode 0 alone.
struct Graph{
 Word w;int p,L;string W;
 int which[D],bv[D],wt[D],base[D],seg[E],in[Q][2],out[Q][2],en=0,bo[4],bi[4],end[8],rm[D],tm[D],jm[D],om[D];
 int comp[Q],pn[T]={};vector<int> vis[T],dd[T];
 vector<int> adj[T][T];int deg[T][T]={};
 struct State{
  int8_t f[D],v[D];int8_t bp,be,shared=-1; // shared M role: -1 none, 0/1 same, 2 different
  int8_t c1[4],c2[4];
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
  auto fixed=[&](int d,int v){which[d]=-1;bv[d]=v;wt[d]=v>=22;jm[d]=(v>=22);};
  for(int j=0;j<Q;j++){int y=W[j]-'0';vis[y].push_back(j);comp[j]=(j>=L);pn[y]+=(j<L);}
  vector<int> rem;for(int x=1;x<4;x++)if(x!=p)rem.push_back(x);
  for(int c=0;c<2;c++)for(int r=0;r<2;r++){
   int k=c?L:0,n=c?Q-L:L;
   int v0=c?(r?22+rem[0]:18+rem[0]):(r?22:18);
   int v1=c?(r?18+rem[1]:22+rem[1]):(r?22+p:18+p);
   for(int j=0;j<=n;j++){int d=add((c?L+1:0)+j);
    if(!j){fixed(d,v0);end[v0-18]=d;}else{out[k+j-1][r]=d;which[d]=W[k+j-1]-'0';wt[d]=1;tm[d]=1<<which[d];}
    if(j==n){fixed(d+1,v1);end[v1-18]=d+1;}else{in[k+j][r]=d+1;which[d+1]=W[k+j]-'0';wt[d+1]=1;tm[d+1]=1<<which[d+1];}
   }
  }
  for(int j=0;j<4;j++){int d=add(-1);bo[j]=d;bi[(j+1)%4]=d+1;fixed(d,18+j);fixed(d+1,18+(j+1)%4);rm[d+1]=1<<j;om[d]=1;}
  assert(en==E);
  for(int j=0;j<4;j++){base[bo[j]^1]=end[j];base[end[j]^1]=bi[j];base[bi[j]^1]=bo[j];base[end[j+4]^1]=end[j+4];}
  for(int d=0;d<D;d++){assert(which[d]>=-1);if(which[d]>=0)dd[which[d]].push_back(d);}
  for(int d=0;d<D;d++)if(which[d]>=0&&which[d^1]>=0){int b=which[d],a=which[d^1];assert(a!=b);adj[a][b].push_back(d);deg[a][b]++;}
  for(int y=0;y<T;y++)for(int m=0;m<8;m++){
   struct Ray{int o,i,di,sign,role,q;};vector<Ray> a[3];int B[2]={};
   for(int j=0;j<3;j++){int q=vis[y][j],u=pa[j],v=pb[j];if(m>>j&1)swap(u,v);int c=comp[q],di=3-u-v,sign=(c?1:-1)*sg(u,v);B[c]+=sg(u,v);
    a[u].push_back({out[q][0],in[q][0],di,sign,2*c,q});a[v].push_back({out[q][1],in[q][1],di,sign,2*c+1,q});}
   for(int det=0;det<2;det++){
    int z=m+8*det;auto&s=st[y][z];s.bp=B[0];s.be=B[1];s.shared=-1;fill(s.c1,s.c1+4,-1);fill(s.c2,s.c2+4,-1);
    for(int v=0;v<3;v++){assert(a[v].size()==2);auto x=a[v][0],b=a[v][1];assert(x.di!=b.di&&x.di!=v&&b.di!=v);
     if(x.role==b.role){assert(s.c1[x.role]<0);s.c1[x.role]=min(x.q,b.q);s.c2[x.role]=max(x.q,b.q);}
     if(w.a>=0&&comp[x.q]==1-w.a&&comp[b.q]==1-w.a){assert(s.shared<0);s.shared=(x.role==b.role?x.role%2:2);}
     int dir=sg(x.di,b.di)*x.sign*b.sign*(det?-1:1),R[4]={x.o,b.o,x.i,b.i};if(dir<0)swap(R[1],R[3]);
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
   return P.excess<=2*U&&P.faces<=20&&P.n2<=U;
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
  if(dep==T){n.full++;if(!primitive(cur))return;n.primitive++;if(P.faces!=20||P.excess!=2*P.n2)return;n.sphere++;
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
  unsigned dom[T];fill(dom,dom+T,65535);
  if(w.a>=0){
   bool aligned=true;int offset=-1;for(int y=0;y<T;y++)if(w.mp[y]>=0){int x=w.ap[y]^w.mp[y];if(offset<0)offset=x;else if(offset!=x)aligned=false;}
   if(mode<3&&!aligned)return;if((mode==1||mode==2)&&w.j!=3)return;
   for(int y=0;y<T;y++){dom[y]=0;for(int z=0;z<16;z++){auto&s=st[y][z];int A=w.a?s.be:s.bp,M=w.a?s.bp:s.be;bool ok;
     if(mode==0)ok=(M==0);else if(mode==1)ok=(M==2*A);else if(mode==2)ok=(M==-2*A);else ok=M==0&&(w.mp[y]<0||s.shared==(1^(mode-3)^w.ap[y]^w.mp[y]));
     if(ok)dom[y]|=1<<z;}if(!dom[y])return;
   }
  }
  n.mode++;n.initialCap[capMax(dom)]++;int cur[T];fill(cur,cur+T,-1);rec(0,cur,dom,init,n,mode);
 }
};
int main(int argc,char**argv){
 // mode F L offset p limit start ; R j A p limit start.
 assert(argc>=5);char type=argv[1][0];int a=atoi(argv[2]),b=atoi(argv[3]),p=atoi(argv[4]);int hi=argc>5?atoi(argv[5]):999999,lo=argc>6?atoi(argv[6]):0;vector<Word> W;
 if(type=='F'){assert((a&1)==(p==2));assert(!(a&1)||b==1);genFull("",{},-1);assert(fullSeq.size()==280);W=wordsFull(a,b);}
 else{assert(type=='R'&&(p==1||p==3));W=wordsRank1(a,b);}
 hi=min(hi,(int)W.size());Counts n;auto start=chrono::steady_clock::now();
 for(int i=lo;i<hi;i++){auto&w=W[i];n.generated++;if(type=='F'){int pc[T]={},ec[T]={};for(char c:w.p)pc[c-'0']++;for(char c:w.e)ec[c-'0']++;bool odd=false,even=false,mix=false;for(int y=0;y<T;y++){odd|=pc[y]%2;even|=!(pc[y]%2);mix|=pc[y]&&ec[y];}if(!odd||!even||!mix)continue;}
  n.words++;Graph g(w,p);if(type=='F')g.run(n,0);else for(int m=0;m<5;m++)g.run(n,m);
 }
 cout<<"TOTAL "<<type<<" "<<a<<" "<<b<<" "<<p<<" "<<lo<<" "<<hi<<" gen "<<n.generated<<" words "<<n.words<<" modes "<<n.mode<<" local "<<n.local<<" domfail "<<n.domfail<<" capfail "<<n.capfail<<" chainfail "<<n.chainfail<<" gaussfail "<<n.gaussfail<<" full "<<n.full<<" primitive "<<n.primitive<<" sphere "<<n.sphere<<" connected "<<n.connected<<" initCap ";for(int x=0;x<=4;x++)cout<<n.initialCap[x]<<",";cout<<" partial ";for(int x=1;x<=6;x++)cout<<n.pass[x]<<"/"<<n.attempt[x]<<",";cout<<"\n";cout.flush();cerr<<"seconds "<<chrono::duration<double>(chrono::steady_clock::now()-start).count()<<"\n";
}
