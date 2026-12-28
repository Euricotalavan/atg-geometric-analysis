// R663 actual t8 k=t zero-row full canonical necessary role and physical search; all actual A lists.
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
struct Word{string p,e;int a=-1;array<int,8>role;vector<int>radial;};
vector<Word> words(int M,int k,const string&W,int roles,int term,const vector<int>&masks){
 vector<Word>out;int mp[8];for(int y=0;y<8;y++)mp[y]=(y>=4)^(k?((roles>>y)&1):0);
 for(int c=0;c<2;c++){string e,o;for(int y=0;y<8;y++)if(mp[y]^c)o+=char('0'+y);else e+=char('0'+y);
  assert(e.size()==4&&o.size()==4);int first=-1,last=-1;for(int y=0;y<8;y++)if(term>>y&1){if(mp[y]^c){assert(last<0);last=y;}else{assert(first<0);first=y;}}
  do{if(first>=0&&e.front()!=char('0'+first))continue;string q=o;do{if(last>=0&&q.back()!=char('0'+last))continue;
  string A;for(int j=0;j<4;j++){A+=e[j];A+=q[j];}
  Word w;w.a=1-M;w.p=M?A:W;w.e=M?W:A;w.radial=masks;for(int y=0;y<8;y++)w.role[y]=(roles>>y)&1;out.push_back(move(w));}while(next_permutation(q.begin(),q.end()));}while(next_permutation(e.begin(),e.end()));
 }
 assert(out.size()==(pc(term)==0?1152:pc(term)==1?288:72));return out;
}
namespace Sieve {
using ::U;
// R663 full-doubled signed-zero two-active necessary canonical M role/planarity sieve.

const int K=8,T=16,D=34;int pc(int x){return __builtin_popcount((unsigned)x);}
struct Stats{array<array<int,2>,K>I;array<int,K>chg{};vector<array<int,3>>sh,bl;vector<array<int,4>>par,rev;vector<array<int,3>>tri;
 Stats(const string&w){array<int,K>n{};for(int i=0;i<T;i++)I[w[i]-'0'][n[w[i]-'0']++]=i;
 for(int i=0;i<T-2;i++)if(w[i]==w[i+2])sh.push_back({w[i]-'0',w[i+1]-'0',i});
 for(int i=0;i<T-3;i++)if(w[i]==w[i+2]&&w[i+1]==w[i+3])bl.push_back({w[i]-'0',w[i+1]-'0',i});
 for(int i=0;i<T-1;i++)for(int j=i+2;j<T-1;j++){
  if(w[i]==w[j]&&w[i+1]==w[j+1])par.push_back({w[i]-'0',w[i+1]-'0',i,j});
  if(w[i]==w[j+1]&&w[i+1]==w[j])rev.push_back({w[i]-'0',w[i+1]-'0',i,j});}
 for(int i=0;i<T-2;i++)if(w[i]!=w[i+1]&&w[i+1]!=w[i+2]&&w[i]!=w[i+2])for(int j=i+3;j<T-2;j++)
  if(w[i+1]==w[j+1]&&((w[i]==w[j]&&w[i+2]==w[j+2])||(w[i]==w[j+2]&&w[i+2]==w[j])))tri.push_back({w[i]-'0',w[i+1]-'0',w[i+2]-'0'});
 for(int y=0;y<K;y++)for(int z=0;z<K;z++)if(y!=z){auto in=[&](int x){return I[y][0]<x&&x<I[y][1];};if(in(I[z][0])!=in(I[z][1]))chg[y]|=1<<z;}
 }};
vector<string> subs(){vector<string>out;array<int,4>used{};string s;auto gen=[&](auto&&self,int next)->void{if(s.size()==8){out.push_back(s);return;}for(int z=0;z<=min(next,3);z++)if(used[z]<2){used[z]++;s+=char('0'+z);self(self,next+(z==next));s.pop_back();used[z]--;}};gen(gen,0);assert(out.size()==105);return out;}
struct Face{int len=0,wt=0,nray=0,coeff=0,late=0;};
struct Plan{vector<pair<int,int>>eq;int odd=0;};
vector<Plan> plans(const string&w,const Stats&S,int M,int r,int roles){
 int F0[D],weight[D],cx[D],in[T],out[T];fill(F0,F0+D,-1);fill(weight,weight+D,1);fill(cx,cx+D,-1);
 vector<int> own;for(int y=0;y<K;y++)if(((roles>>y)&1)==r)own.push_back(y);
 F0[1]=0;F0[D-2]=D-1;if(M==0&&r==0)weight[0]=weight[D-1]=0;if(M==1)weight[r?D-1:0]=0;
 for(int j=0;j<T;j++){in[j]=2*j+1;out[j]=2*(j+1);int y=w[j]-'0';if(((roles>>y)&1)!=r){F0[in[j]^1]=out[j];F0[out[j]^1]=in[j];cx[in[j]]=cx[out[j]]=j;}}
 vector<Plan>P;
 for(int mask=0;mask<(1<<(int)own.size());mask++){int F[D];copy(F0,F0+D,F);
  for(int a=0;a<(int)own.size();a++){int y=own[a],j=S.I[y][0],k=S.I[y][1];int R[4]={out[j],out[k],in[j],in[k]};if(mask>>a&1)swap(R[1],R[3]);for(int t=0;t<4;t++)F[R[t]^1]=R[(t+1)%4];}
  int id[D];fill(id,id+D,-1);vector<Face>face;for(int d=0;d<D;d++)if(id[d]<0){Face f;int x=d;do{assert(x>=0&&x<D&&id[x]<0);id[x]=face.size();f.len++;f.wt+=weight[x];if(cx[x]>=0){int j=cx[x],y=w[j]-'0';f.nray++;f.coeff^=1<<y;f.late^=(j==S.I[y][1]);}x=F[x];}while(x!=d);face.push_back(f);}
  if(face.size()!=own.size()+1)continue;
  vector<int> ext;
  if(M==0){if(r==0){if(id[0]==id[D-1])ext.push_back(id[0]);}else for(int z=0;z<(int)face.size();z++)ext.push_back(z);}
  else ext.push_back(id[r?D-1:0]);
  for(int e:ext){bool ok=true;Plan p;for(int z=0;z<(int)face.size();z++)if(z!=e){auto f=face[z];if(f.nray==0&&(f.wt<4||f.wt%2)){ok=false;break;}p.eq.push_back({f.coeff,(f.nray%2)^f.late});p.odd+=f.nray%2;}if(ok)P.push_back(move(p));}
 }
 return P;
}
bool side(const string&w,const Stats&S,int roles,int radial){
 int start[2],end[2];for(int r=0;r<2;r++){
  int par=0,st=-1;array<int,K>prev;prev.fill(-1);
  for(int j=0;j<T;j++){int y=w[j]-'0';
   if(((roles>>y)&1)==r){if(prev[y]<0)prev[y]=par;else if(prev[y]!=par)return false;}
   else{bool israd=(((radial>>y)&1)==(j==S.I[y][1]));if(israd)par^=1;else{int a=1^par;if(st<0)st=a;else if(st!=a)return false;}}
  }assert(st>=0);start[r]=st;end[r]=st^par;
 }
 return start[0]==end[1];
}
int minodd(const vector<Plan>&P,int mask){int v=99;for(auto&p:P){if(p.odd>=v)continue;bool ok=true;for(auto [a,b]:p.eq)if((pc(a&mask)&1)!=b){ok=false;break;}if(ok)v=min(v,p.odd);}return v;}
struct Count{U raw=0,constant=0,dbl=0,twosh=0,block=0,parallel=0,reversed=0,triple=0,short0=0,terminal=0,gauss=0,mode=0,planar=0,radial=0,side=0,survive=0,radialm=0;U terms[3]={};};
template<class F> void run(int M,int lo,int hi,F cb){assert((M==0||M==1)&&lo>=0&&lo<hi&&hi<=11025);
 auto sub=subs();Count c[2];int wi=-1;
 for(auto&a:sub)for(auto&b:sub){wi++;if(wi<lo||wi>=hi)continue;string w;for(int i=0;i<8;i++){w+=a[i];w+=char(b[i]+4);}Stats S(w);
 for(int roles=0;roles<256;roles++){
  auto r=[&](int y){return (roles>>y)&1;};bool ok[2]={true,true};for(auto&n:c)n.raw++;
  if(roles==0||roles==255){for(auto&n:c)n.constant++;continue;}
  if(S.bl.size()>1){for(auto&n:c)n.dbl++;continue;}
  bool bad=false;for(int i=0;i<(int)S.sh.size();i++)for(int j=i+1;j<(int)S.sh.size();j++)if(S.sh[i][1]==S.sh[j][1]&&S.sh[i][0]!=S.sh[j][0])bad=true;
  if(bad){for(auto&n:c)n.twosh++;continue;}
  if(!S.bl.empty()){c[1].block++;ok[1]=false;if(r(S.bl[0][0])==r(S.bl[0][1])){c[0].block++;continue;}}
  #define FAIL(field) {for(int k=0;k<2;k++)if(ok[k])c[k].field++;continue;}
  bad=false;for(auto[x,y,i,j]:S.par)if(r(x)==r(y))bad=true;if(bad)FAIL(parallel);
  bad=false;for(auto[x,y,i,j]:S.rev)if(r(x)==r(y)){
   if(M==1||r(x)==0){bad=true;break;}
   auto outer=[&](int q){return q<i||q>j+1;};auto mid=[&](int q){return q>i+1&&q<j;};
   for(int q=0;q<T;q++)if(outer(q)&&r(w[q]-'0')!=r(x))bad=true;
   for(int z=0;z<K;z++)if(r(z)==r(x)&&((outer(S.I[z][0])&&mid(S.I[z][1]))||(outer(S.I[z][1])&&mid(S.I[z][0]))))bad=true;
   if(bad)break;
  }if(bad)FAIL(reversed);
  bad=false;for(auto[x,y,z]:S.tri)if(r(x)==r(z)&&r(x)!=r(y))bad=true;if(bad)FAIL(triple);
  bad=false;if(M==0)for(auto[x,y,i]:S.sh)if(!r(x)&&!r(y))bad=true;if(bad)FAIL(short0);
  int term=0;for(auto[x,y,i]:S.bl)term|=(1<<x)|(1<<y);for(auto[x,y,i]:S.sh)if(r(x)!=r(y))term|=1<<y;
  if(pc(term)>2)FAIL(terminal);
  bad=false;if(M==0)for(int y=0;y<K;y++)if(!r(y)&&(pc(S.chg[y]&(~roles)&255)&1))bad=true;if(bad)FAIL(gauss);
  int AP[2]={240,roles^240};for(int k=0;k<2;k++)if(ok[k]&&((k&&pc(AP[k])!=4)||(pc(term)==2&&pc(term&AP[k])!=1))){c[k].mode++;ok[k]=false;}
  if(!ok[0]&&!ok[1])continue;
  auto P0=plans(w,S,M,0,roles),P1=plans(w,S,M,1,roles);if(P0.empty()||P1.empty())FAIL(planar);
  vector<int> masks;int rp=0,sp=0;if(M==1){
   for(int j=0;j<256;j++)if(minodd(P0,j)+minodd(P1,j)<=2){rp++;if(side(w,S,roles,j)){sp++;masks.push_back(j);}}
   if(!rp)FAIL(radial);if(!sp)FAIL(side);
  }
  for(int k=0;k<2;k++)if(ok[k]){auto&n=c[k];n.survive++;n.terms[pc(term)]++;n.radialm+=sp;cb(M,k,wi,w,roles,term,masks);}
 }
 }
 for(int k=0;k<2;k++){auto&n=c[k];cout<<"TOTAL "<<M<<" "<<k<<" "<<lo<<" "<<hi<<" raw "<<n.raw<<" constant "<<n.constant<<" doubleblock "<<n.dbl<<" twoshort "<<n.twosh<<" block "<<n.block<<" parallel "<<n.parallel<<" reversed "<<n.reversed<<" triple "<<n.triple<<" short "<<n.short0<<" terminal "<<n.terminal<<" gauss "<<n.gauss<<" mode "<<n.mode<<" planar "<<n.planar<<" radial "<<n.radial<<" side "<<n.side<<" survive "<<n.survive<<" terms "<<n.terms[0]<<","<<n.terms[1]<<","<<n.terms[2]<<" radialm "<<n.radialm<<"\n";}
}

}
struct Graph{
 Word w;int p,L;string W;
 int which[D],bv[D],wt[D],base[D],seg[E],in[Q][2],out[Q][2],en=0,bo[4],bi[4],end[8],rm[D],tm[D],jm[D],om[D];
 int comp[Q],pn[T]={};vector<int> vis[T],dd[T];
 vector<int> adj[T][T];int deg[T][T]={};
 struct State{
  int8_t f[D],v[D];int8_t bp,be,shared=-1,radpos=-1; // shared M role: -1 none, 0/1 same, 2 different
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
    int z=m+8*det;auto&s=st[y][z];s.bp=B[0];s.be=B[1];s.shared=-1;s.radpos=-1;fill(s.c1,s.c1+4,-1);fill(s.c2,s.c2+4,-1);
    for(int v=0;v<3;v++){assert(a[v].size()==2);auto x=a[v][0],b=a[v][1];assert(x.di!=b.di&&x.di!=v&&b.di!=v);
     if(w.a==0&&(x.role==0||b.role==0)&&(x.role>=2||b.role>=2))s.radpos=x.role==0?b.q:x.q;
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
   if(w.a==0){bool any=false;for(int mask:w.radial){bool ok=true;for(int t=0;t<T;t++){int q=L+((mask>>t&1)?w.e.rfind(char('0'+t)):w.e.find(char('0'+t)));bool good=false;for(unsigned z=nd[t];z;z&=z-1)if(st[t][__builtin_ctz(z)].radpos==q){good=true;break;}if(!good){ok=false;break;}}if(ok){any=true;break;}}if(!any){cur[y]=-1;continue;}}
   n.pass[dep+1]++;rec(dep+1,cur,nd,NP,n,mode);cur[y]=-1;
  }
 }
 void run(Counts&n,int mode){
  int ms=w.a?0:L,as=w.a?L:0,ae=w.a?Q-1:L-1,ml=16;
  unsigned dom[T];fill(dom,dom+T,0);
  struct Lobe{int s,t,d,e,h;}; vector<Lobe> lob;
  for(int i=0;i+2<ml;i++){
   int q=ms+i,mid=q+1,x=W[q]-'0',y=W[mid]-'0';
   if(W[q]!=W[q+2]||w.role[x]==w.role[y])continue;
   int aq=(W[as]-'0'==y?as:ae);assert(W[aq]-'0'==y);
   int rr=w.role[x],ar=w.a?(aq==as?1:0):1;
   int d=out[q][rr],e=out[mid][rr],h=aq==as?in[aq][ar]:out[aq][ar];
   if((mode>>lob.size())&1){swap(d,e);d^=1;e^=1;}
   assert(which[d]==x&&which[d^1]==y&&which[e]==y&&which[e^1]==x&&which[h]==y&&which[h^1]<0&&bv[h^1]>=28&&base[h]==(h^1));
   lob.push_back({x,y,d,e,h});
  }
  assert(lob.size()<=2);if(mode>=(1<<(int)lob.size()))return;
  for(int y=0;y<T;y++){
   for(int z=0;z<16;z++){auto&s=st[y][z];int M=w.a?s.bp:s.be;bool ok=M==0;
    ok&=(s.shared==w.role[y]);
    if(w.a==0){bool radok=false;int q0=L+w.e.find(char('0'+y)),q1=L+w.e.rfind(char('0'+y));for(int mask:w.radial){int q=(mask>>y&1)?q1:q0;if(s.radpos==q){radok=true;break;}}ok&=radok;}
    for(auto l:lob){
     if(y==l.s)ok&=(s.f[l.e]==l.d);
     if(y==l.t)ok&=(s.f[l.d]==l.h&&s.f[l.h^1]==l.e);
    }
    if(ok)dom[y]|=1<<z;
   }
   if(!dom[y])return;
  }
  n.mode++;n.initialCap[capMax(dom)]++;int cur[T];fill(cur,cur+T,-1);rec(0,cur,dom,init,n,mode);
 }
};
int main(int argc,char**argv){
 int M=argc>1?atoi(argv[1]):0,lo=argc>2?atoi(argv[2]):0,hi=argc>3?atoi(argv[3]):11025,term=argc>4?atoi(argv[4]):-1;
 assert(M>=0&&M<=1&&lo>=0&&hi<=11025&&lo<hi&&term>=-1&&term<=2);
 Counts totals[2][3][2];U rows[2][3]={};
 Sieve::run(M,lo,hi,[&](int m,int k,int wi,const string&W,int r,int tm,const vector<int>&masks){
  int q=pc(tm);if(term>=0&&q!=term)return;rows[k][q]++;auto ws=words(m,k,W,r,tm,masks);
  for(auto&w:ws)for(int p:{1,3}){auto&n=totals[k][q][p==3];n.generated++;n.words++;Graph g(w,p);for(int b=0;b<4;b++)g.run(n,b);}
 });
 for(int k=0;k<2;k++)for(int t=0;t<3;t++)if(term<0||t==term)for(int p:{1,3}){
  auto&n=totals[k][t][p==3];cout<<"FULL "<<M<<" "<<lo<<" "<<hi<<" "<<k<<" "<<t<<" "<<p<<" rows "<<rows[k][t]<<" gen "<<n.generated<<" modes "<<n.mode<<" local "<<n.local<<" domfail "<<n.domfail<<" capfail "<<n.capfail<<" chainfail "<<n.chainfail<<" gaussfail "<<n.gaussfail<<" full "<<n.full<<" primitive "<<n.primitive<<" sphere "<<n.sphere<<" connected "<<n.connected<<" initCap ";for(int x=0;x<=4;x++)cout<<n.initialCap[x]<<",";cout<<" partial ";for(int x=1;x<=8;x++)cout<<n.pass[x]<<"/"<<n.attempt[x]<<",";cout<<"\n";
 }
}

