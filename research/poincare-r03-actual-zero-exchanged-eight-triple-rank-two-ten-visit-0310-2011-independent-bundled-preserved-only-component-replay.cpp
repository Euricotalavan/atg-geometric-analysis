// R666 independent C-first exact 0310|2011 length10 pilot.
// Explicit position-choice and slot lists, first ordered local gauge, DSU faces.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
const int T=8,Q=24,V=32,E=56,D=112,LP=14,LC=10;
void pairs(int m,int*a,int*b){a[0]=0;b[0]=1;a[1]=(m&1)?1:0;b[1]=2;a[2]=(m&1)?0:1;b[2]=2;if(m&2)swap(a[1],b[1]);if(m&4)swap(a[2],b[2]);}
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}int pc(unsigned x){return __builtin_popcount(x);}
using Ch=pair<int,int>;
bool inside(Ch a,int x){return a.first<x&&x<a.second;}
bool inter(Ch a,Ch b){return inside(a,b.first)!=inside(a,b.second);}
using Bits=array<U,4>;
Bits andB(const Bits&a,const Bits&b){Bits z;for(int i=0;i<4;i++)z[i]=a[i]&b[i];return z;}
bool hasBits(const Bits&a){return a[0]||a[1]||a[2]||a[3];}
int popB(const Bits&a){int n=0;for(U x:a)n+=__builtin_popcountll(x);return n;}
Bits allB(){return {~U(0),~U(0),~U(0),~U(0)};}
Bits Dbit[T][2];
void initBits(){for(int y=0;y<T;y++)for(int m=0;m<256;m++)Dbit[y][m>>y&1][m/64]|=U(1)<<(m%64);}
struct Count{U P=0,C=0,Pm=0,Cm=0,words=0,wordJoin=0,join=0,local=0,full=0,connected=0,sphere=0,pass[9]={},signPass=0,signSlots=0,signReject=0;};
struct G{
 int k,p,L;string word;int which[D],baseV[D],base[D],wt[D],ri[D],outMark[D],end[8],ins[Q][2],outs[Q][2],bo[4],bi[4],en=0;vector<int> vis[T],dd[T];int adj[T][T]={};
 
 struct Local{int8_t f[D],v[D];};Local S[T][16];int order[T];
 struct State{uint8_t parent[D],w[D],size[D],rim[D],outer[D];int faces=0,n2=0,n6=0,excess=0;};State init;
 struct Node{State P;array<int,16>next;Node(const State&p):P(p){next.fill(-2);}};
 vector<Node> trie;

 int find(const State&s,int a)const{while(a!=s.parent[a])a=s.parent[a];return a;}
 bool link(State&s,int d,int e)const{
  int a=find(s,d),b=find(s,e);if(a==b){int m=s.w[a],l=s.size[a],r=s.rim[a],o=s.outer[a];++s.faces;
   if(o){if(m||l!=4||r)return false;}else{if(m!=2&&m!=4&&m!=6)return false;if(m==2&&(!r||l!=4||++s.n2>1))return false;if(m==6&&++s.n6>1)return false;}return s.faces<=26;
  }
  if(s.size[a]<s.size[b])swap(a,b);s.parent[b]=a;s.size[a]+=s.size[b];s.excess+=max(0,(int)s.w[a]+s.w[b]-4)-max(0,(int)s.w[a]-4)-max(0,(int)s.w[b]-4);s.w[a]+=s.w[b];s.rim[a]|=s.rim[b];s.outer[a]|=s.outer[b];return s.w[a]<=6&&s.excess<=2;
 }

 G(const string&P,const string&C,int p):k(C.size()/2),p(p),L(P.size()),word(P+C){
  fill(which,which+D,-2);fill(baseV,baseV+D,-1);fill(base,base+D,-1);fill(end,end+8,-1);fill(ri,ri+D,0);fill(outMark,outMark+D,0);
  for(int j=0;j<Q;j++)vis[word[j]-'0'].push_back(j);
  auto fix=[&](int d,int v){which[d]=-1;baseV[d]=v;wt[d]=v>=28;};auto add=[&](){assert(en<E);return 2*en++;};
  auto mark=[&](int d,int q){which[d]=word[q]-'0';wt[d]=1;};
  for(int r=0;r<2;r++){int a=r?28:24,b=r?28+p:24+p;
   for(int j=0;j<=L;j++){int d=add();if(!j){fix(d,a);end[a-24]=d;}else{outs[j-1][r]=d;mark(d,j-1);}
    if(j==L){fix(d+1,b);end[b-24]=d+1;}else{ins[j][r]=d+1;mark(d+1,j);}}
  }
  vector<int> rem;for(int i=1;i<4;i++)if(i!=p)rem.push_back(i);for(int r=0;r<2;r++){int a=r?28+rem[0]:24+rem[0],b=r?24+rem[1]:28+rem[1],d=add();fix(d,a);fix(d+1,b);end[a-24]=d;end[b-24]=d+1;}
  for(int r=0;r<2;r++)for(int j=0;j<2*k;j++){int a=L+j,b=L+(j+1)%(2*k),d=add();outs[a][r]=d;ins[b][r]=d+1;mark(d,a);mark(d+1,b);}
  for(int j=0;j<4;j++){int d=add();bo[j]=d;bi[(j+1)%4]=d+1;fix(d,24+j);fix(d+1,24+(j+1)%4);outMark[d]=1;ri[d+1]=(j==(p==1?0:3));}
  assert(en==E&&word.size()==Q);
  for(int j=0;j<4;j++){base[bo[j]^1]=end[j];base[end[j]^1]=bi[j];base[bi[j]^1]=bo[j];base[end[j+4]^1]=end[j+4];}
  for(int d=0;d<D;d++){assert(which[d]>=-1);if(which[d]>=0)dd[which[d]].push_back(d);if(which[d]>=0&&which[d^1]>=0){assert(which[d]!=which[d^1]);adj[which[d]][which[d^1]]++;}}
  for(int y=0;y<T;y++){assert(vis[y].size()==3);for(int m=0;m<8;m++){
   int A[3],B[3];pairs(m,A,B);struct Ray{int o,i,n,s;};vector<Ray>R[3];for(int j=0;j<3;j++){int q=vis[y][j],a=A[j],b=B[j];int n=3-a-b,s=sg(a,b)*(q<L?-1:1);
    R[a].push_back({outs[q][0],ins[q][0],n,s});R[b].push_back({outs[q][1],ins[q][1],n,s});}
   for(int det=0;det<2;det++){auto&H=S[y][m+8*det];for(int v=0;v<3;v++){auto a=R[v][0],b=R[v][1];assert(R[v].size()==2&&a.n!=b.n);int s=sg(a.n,b.n)*a.s*b.s*(det?-1:1),r[4]={a.o,b.o,a.i,b.i};if(s<0)swap(r[1],r[3]);for(int j=0;j<4;j++){H.v[r[j]]=3*y+v;H.f[r[j]^1]=r[(j+1)%4];}}}
  }}
  for(int d=0;d<D;d++){init.parent[d]=d;init.w[d]=wt[d];init.size[d]=1;init.rim[d]=ri[d];init.outer[d]=outMark[d];}
  for(int d=0;d<D;d++)if(base[d]>=0){bool ok=link(init,d,base[d]);assert(ok);}
  unsigned used=0;for(int i=0;i<T;i++){int best=-1,sc=-1;for(int y=0;y<T;y++)if(!(used>>y&1)){int a=0,b=0;for(int z=0;z<T;z++){b+=adj[y][z];if(used>>z&1)a+=adj[y][z];}if(10*a+b>sc){sc=10*a+b;best=y;}}order[i]=best;used|=1<<best;}
  trie.emplace_back(init);
 }


 int extend(int node,int y,int full){
  int id=trie[node].next[full];if(id!=-2)return id;State Q=trie[node].P;auto&H=S[y][full];bool ok=true;for(int j:dd[y])if(!link(Q,j^1,H.f[j^1])){ok=false;break;}
  if(!ok){trie[node].next[full]=-1;return -1;}id=trie.size();trie[node].next[full]=id;trie.emplace_back(Q);return id;
 }
 void tail(const array<int,T>&m,int i,const State&P,const Bits&dom,int*rot,Count&n){
  if(i==T){n.full++;if(P.faces!=26||P.n2!=P.n6)return;n.sphere++;cout<<"SURVIVE "<<p<<" "<<word<<" "<<P.faces<<","<<P.n2<<" ";for(int y=0;y<T;y++)cout<<m[y]+8*rot[y]<<",";cout<<"\n";return;}
  int y=order[i];for(int d=0;d<2;d++){Bits nd=andB(dom,Dbit[y][d]);if(!hasBits(nd)){n.signReject++;continue;}n.local++;State Q=P;auto&H=S[y][m[y]+8*d];bool ok=true;for(int j:dd[y])if(!link(Q,j^1,H.f[j^1])){ok=false;break;}if(!ok)continue;n.pass[i+1]++;rot[y]=d;tail(m,i+1,Q,nd,rot,n);}
 }
 void prefix(const array<int,T>&m,int i,int node,const Bits&dom,int*rot,Count&n){
  if(i==4){tail(m,i,trie[node].P,dom,rot,n);return;}int y=order[i];for(int d=0;d<2;d++){Bits nd=andB(dom,Dbit[y][d]);if(!hasBits(nd)){n.signReject++;continue;}n.local++;int next=extend(node,y,m[y]+8*d);if(next<0)continue;n.pass[i+1]++;rot[y]=d;prefix(m,i+1,next,nd,rot,n);}
 }
 void run(const array<int,T>&m,const Bits&dom,Count&n){
  // Every retained tuple is connected: both P roles meet each other, both C roles meet actual R, and zero E leads attach the cuff.
  n.connected++;int r[T];prefix(m,0,0,dom,r,n);
 }

};


using Mask=unsigned;
struct Pt{int a,x,b,y,sgn;};
const int ci[T]={1,1,1,2,0,0,2,3},po[T]={0,2,4,6,7,10,13,14},co[T]={0,1,2,3,5,5,5,7};
vector<Pt> points(int y,int m){
 int A[3],B[3];pairs(m,A,B);vector<Pt>ret;
 for(int v=0;v<3;v++){vector<array<int,4>>L;for(int j=0;j<3;j++){int c=j>=3-ci[y],k=c?co[y]+j-3+ci[y]:po[y]+j,h=3-A[j]-B[j],e=(c?1:-1)*sg(A[j],B[j]);if(A[j]==v)L.push_back({2*c,k,h,e});if(B[j]==v)L.push_back({2*c+1,k,h,e});}assert(L.size()==2);sort(L.begin(),L.end());auto a=L[0],b=L[1];ret.push_back({a[0],a[1],b[0],b[1],sg(a[2],b[2])*a[3]*b[3]});}return ret;
}
vector<Pt>L[T][8];
vector<string> choosePos(vector<pair<int,int>>items,bool P){
 int N=0;for(auto[y,k]:items)N+=k;string w(N,'?');vector<string>o;
 function<void(int,unsigned,array<int,4>)>gen=[&](int j,unsigned left,array<int,4>prev){if(j==(int)items.size()){assert(!left);o.push_back(w);return;}auto[y,k]=items[j];for(unsigned m=left;m;m=(m-1)&left)if(pc(m)==k){int f=__builtin_ctz(m);if(P&&f<prev[k])continue;for(unsigned a=m;a;a&=a-1)w[__builtin_ctz(a)]='0'+y;auto np=prev;np[k]=f;gen(j+1,left^m,np);}};gen(0,(1<<N)-1,{-1,-1,-1,-1});sort(o.begin(),o.end());return o;
}
string zip(const string&a,const string&b){assert(a.size()==b.size());string w;for(int j=0;j<(int)a.size();j++){w+=a[j];w+=b[j];}return w;}
vector<string> pwords(int c){vector<string>o;auto X=choosePos({{0,2},{1,2},{2,2},{3,1}},true),Y=choosePos({{4,3},{5,3},{6,1}},true);for(auto&a:X)for(auto&b:Y)o.push_back(c?zip(b,a):zip(a,b));assert(o.size()==7350);return o;}
bool canonC(const string&w){string u(LC,'?');for(int a=0;a<LC;a+=2)for(int d:{1,-1}){for(int k=0;k<LC;k++)u[k]=w[(a+d*k+LC)%LC];if(u<w)return false;}return true;}
vector<string> cwords(int c){vector<string>o;auto X=choosePos({{0,1},{1,1},{2,1},{3,2}},false),Y=choosePos({{6,2},{7,3}},false);for(auto&a:X)for(auto&b:Y){string w=c?zip(b,a):zip(a,b);if(canonC(w))o.push_back(w);}assert(o.size()==60);return o;}
struct CC{int n[2]={},nm=0;Ch ch[2][6],mu[14];};
void append(CC&t,const CC&s){for(int r=0;r<2;r++)for(int i=0;i<s.n[r];i++){assert(t.n[r]<6);t.ch[r][t.n[r]++]=s.ch[r][i];}for(int i=0;i<s.nm;i++){assert(t.nm<14);t.mu[t.nm++]=s.mu[i];}}
void addCC(CC&t,Pt v,const int*pos,int off){int x=pos[v.x],y=pos[v.y];if(v.a==v.b){int r=v.a-off;t.ch[r][t.n[r]++]=minmax(x,y);}else{assert(v.a==off&&v.b==off+1);t.mu[t.nm++]={x,y};}}
struct Hits{int n[2][2]={},p[2][2][8];};
bool half(const CC&a,const Hits&h){for(int r=0;r<2;r++)for(int i=0;i<a.n[r];i++)for(int s=0;s<2;s++){int c=0;for(int j=0;j<h.n[s][r];j++)c+=inside(a.ch[r][i],h.p[s][r][j]);if(c%2!=s)return false;}return true;}
bool pairPass(const CC&a,bool open){
 if(!a.n[0]||(!open&&!a.n[1])||a.nm%2)return false;
 for(int r=0;r<2;r++)for(int i=0;i<a.n[r];i++){auto v=a.ch[r][i];int h=0;for(int j=0;j<a.n[r];j++)if(i!=j)h+=inter(v,a.ch[r][j]);if(h%2!=(open?r:0))return false;
  int q=0;for(int k=0;k<a.nm;k++)q+=inside(v,r?a.mu[k].second:a.mu[k].first);if(q%2!=(open?(r^1):0))return false;
 }
 for(int i=0;i<a.n[0];i++)for(int j=0;j<a.n[1];j++){int h=0;for(int k=0;k<a.nm;k++){auto[x,y]=a.mu[k];h+=inside(a.ch[0][i],x)&&inside(a.ch[1][j],y);}if(h%2)return false;}return true;
}
struct Small{uint8_t n=0,a[8]={};void push_back(int x){assert(n<8&&x>=0&&x<12);a[n++]=x;}int size()const{return n;}const uint8_t*begin()const{return a;}const uint8_t*end()const{return a+n;}};
vector<Pt> NL[T][8];int neg[T][8],ct[LC],pt[LP],col[T][8][2];
map<array<int,T>,Bits>normalizedCache;
Bits rowMask(array<int,T> z){int pivot=0;for(int y=0;y<T;y++)if(z[y]){pivot=z[y];break;}if(!pivot)return allB();if(pivot<0)for(auto&v:z)v=-v;auto it=normalizedCache.find(z);if(it!=normalizedCache.end())return it->second;int L[16]={},R[16]={};for(int m=0;m<16;m++)for(int j=0;j<4;j++){L[m]+=(m>>j&1)?-z[j]:z[j];R[m]+=(m>>j&1)?-z[j+4]:z[j+4];}Bits b={};for(int a=0;a<16;a++)for(int e=0;e<16;e++)if(L[a]+R[e]==0){int m=a+16*e;b[m/64]|=U(1)<<(m%64);}normalizedCache[z]=b;return b;}
Bits unnormalize(const Bits&d,int em){Bits out={};for(int j=0;j<4;j++)for(U m=d[j];m;m&=m-1){int x=(64*j+__builtin_ctzll(m))^em;out[x/64]|=U(1)<<(x%64);}return out;}

struct POnly {
 static constexpr int N=4*LP+16;
 int base[N],wt[N],rim[N],outer[N],through[N],in[LP][2],out[LP][2],end[8],bo[4],bi[4],which[N],D=0;
 vector<int>vis[8], dd[8];int8_t F[8][16][N];
 POnly(const string&P,int p){
  fill(base,base+N,-2);fill(which,which+N,-1);fill(end,end+8,-1);fill(rim,rim+N,0);fill(outer,outer+N,0);memset(F,-2,sizeof(F));
  for(int j=0;j<LP;j++)vis[P[j]-'0'].push_back(j);
  auto add=[&](){int d=D;D+=2;assert(D<=N);return d;};
  auto fixed=[&](int d,int x){wt[d]=x>=4;end[x]=d;};
  auto mark=[&](int d,int j){which[d]=P[j]-'0';wt[d]=1;dd[which[d]].push_back(d);};
  for(int r=0;r<2;r++)for(int j=0;j<=LP;j++){int d=add();
   if(!j)fixed(d,r?4:0);else{out[j-1][r]=d;mark(d,j-1);}
   if(j==LP)fixed(d+1,r?4+p:p);else{in[j][r]=d+1;mark(d+1,j);}}
  fill(through,through+N,-1);for(int q=0;q<LP;q++)for(int r=0;r<2;r++){through[in[q][r]]=out[q][r];through[out[q][r]]=in[q][r];}vector<int> rem;for(int i=1;i<4;i++)if(i!=p)rem.push_back(i);
  for(int r=0;r<2;r++){int d=add();fixed(d,r?4+rem[0]:rem[0]);fixed(d+1,r?rem[1]:4+rem[1]);}
  for(int j=0;j<4;j++){int d=add();bo[j]=d;bi[(j+1)%4]=d+1;wt[d]=wt[d+1]=0;outer[d]=1;rim[d+1]=(j==(p==1?0:3));}
  assert(D==N);
  for(int j=0;j<4;j++){base[bo[j]^1]=end[j];base[end[j]^1]=bi[j];base[bi[j]^1]=bo[j];base[end[j+4]^1]=end[j+4];}
  for(int y=0;y<8;y++)for(int m=0;m<8;m++){
   struct Ray{int o,i,n,s;};vector<Ray>R[3];
   int A[3],B[3];pairs(m,A,B);for(int j=0;j<3;j++){int a=A[j],b=B[j];int n=3-a-b,c=j>=(int)vis[y].size(),s=sg(a,b)*(c?1:-1),q=c?-1:vis[y][j];
    R[a].push_back({c?-1:out[q][0],c?-1:in[q][0],n,s});
    R[b].push_back({c?-1:out[q][1],c?-1:in[q][1],n,s});
   }
   for(int d=0;d<2;d++)for(int v=0;v<3;v++){auto a=R[v][0],b=R[v][1];int sign=sg(a.n,b.n)*a.s*b.s*(d?-1:1),ray[4]={a.o,b.o,a.i,b.i};if(sign<0)swap(ray[1],ray[3]);for(int j=0;j<4;j++)if(ray[j]>=0)F[y][m+8*d][ray[j]^1]=ray[(j+1)%4];}
  }
 }

 bool testf(const int*f)const{int pr[N],uf[N],w[N],l[N],r[N],o[N],cyc[N]={},stop[N]={};fill(pr,pr+N,-1);iota(uf,uf+N,0);copy(wt,wt+N,w);fill(l,l+N,1);copy(rim,rim+N,r);copy(outer,outer+N,o);int h[N],pp=0,par[N];copy(f,f+N,h);iota(par,par+N,0);for(int y=0;y<T;y++)for(int q:dd[y]){if(f[q^1]<0){assert(through[q]>=0);h[q^1]=through[q];}else pp++;}assert(pp%4==0);auto root=[&](int a){while(a!=par[a])a=par[a];return a;};for(int i=0;i<N;i++){assert(h[i]>=0&&h[i]<N);par[root(i)]=root(h[i]);}int nf=0;for(int i=0;i<N;i++)nf+=par[i]==i;if(nf!=2+pp/4)return false;
  auto find=[&](int a){while(a!=uf[a])a=uf[a];return a;};
  for(int d=0;d<N;d++){assert(f[d]>=-1);if(f[d]>=0){assert(pr[f[d]]==-1);pr[f[d]]=d;int a=find(d),b=find(f[d]);if(a==b){assert(!cyc[a]);cyc[a]=1;}else{assert(!cyc[a]&&!cyc[b]);if(l[a]<l[b])swap(a,b);uf[b]=a;w[a]+=w[b];l[a]+=l[b];r[a]|=r[b];o[a]|=o[b];}}}
  for(int d=0;d<N;d++)if(f[d]<0){int a=find(d);w[a]++;stop[a]++;}
  int ex=0,n2=0,n6=0;for(int a=0;a<N;a++)if(uf[a]==a){
   assert((cyc[a]&&stop[a]==0)||(!cyc[a]&&stop[a]==1));
   if(cyc[a]){if(o[a]){if(w[a]||l[a]!=4||r[a])return false;}else{if(w[a]!=2&&w[a]!=4&&w[a]!=6)return false;if(w[a]==2&&(!r[a]||l[a]!=4||++n2>1))return false;if(w[a]==6&&++n6>1)return false;}}
   if(w[a]>6)return false;ex+=max(0,w[a]-4);if(ex>2)return false;
  }return true;
 }

 bool good(const array<int,T>&m,int b)const{int f[N];copy(base,base+N,f);for(int y=0;y<T;y++)for(int q:dd[y])f[q^1]=F[y][m[y]+8*(b>>y&1)][q^1];return testf(f);}
 bool goodPattern(const vector<Pt>&pat,const int*pos,int sign)const{
  int f[N];copy(base,base+N,f);for(int y=0;y<T;y++)for(int d:dd[y])f[d^1]=-1;
  for(auto x:pat)if(x.b<2){int u=pos[x.x],v=pos[x.y],y=pt[x.x];assert(y==pt[x.y]&&x.sgn);int R[4]={out[u][x.a],out[v][x.b],in[u][x.a],in[v][x.b]};if(x.sgn*(sign>>y&1?-1:1)<0)swap(R[1],R[3]);for(int j=0;j<4;j++)f[R[j]^1]=R[(j+1)%4];}
  return testf(f);
 }
 Bits patternDomain(const vector<Pt>&pat,const int*pos)const{
  unsigned active=0;for(auto x:pat)if(x.b<2)active|=1u<<pt[x.x];bool pass[256]={};for(unsigned m=active;;m=(m-1)&active){pass[m]=goodPattern(pat,pos,m);if(!m)break;}Bits d={};for(int k=0;k<256;k++)if(pass[k&active])d[k/64]|=U(1)<<(k%64);return d;
 }
 Bits filter(const array<int,T>&m,int em,Bits d)const{Bits r={};for(int k=0;k<256;k++)if((d[k/64]>>(k%64)&1)&&good(m,k^em))r[k/64]|=U(1)<<(k%64);return r;}
};

struct Desc{uint16_t word;uint8_t em,m[8];};
struct Group{Mask insideP[2][6][2];Bits cdom;vector<Desc>C;};
struct Pat{
 vector<Pt>p;vector<Group>Q;map<pair<array<Mask,24>,Bits>,int>index;int slotCoeff[2][2][LP]={};Mask all[2][2]={};vector<int>positions[2][2];vector<Bits>slot[2][2];
 void setup(const vector<Pt>&pp){
  p=pp;for(auto x:p)if(x.b>=2){int u=x.a,r=x.b-2;assert(x.x<LP&&x.sgn&&slotCoeff[u][r][x.x]==0);slotCoeff[u][r][x.x]=x.sgn;all[u][r]|=1u<<x.x;}
  for(int u=0;u<2;u++)for(int r=0;r<2;r++){for(int e=0;e<LP;e++)if(all[u][r]>>e&1)positions[u][r].push_back(e);int k=positions[u][r].size();assert(k<=10);slot[u][r].resize(1u<<k);for(unsigned j=0;j<(1u<<k);j++){array<int,T>z{};for(int i=0;i<k;i++)if(j>>i&1){int e=positions[u][r][i];z[pt[e]]+=slotCoeff[u][r][e];}slot[u][r][j]=rowMask(z);}}
 }
 Bits slotDom(int u,int r,Mask m)const{assert((m&~all[u][r])==0);unsigned j=0;for(int i=0;i<(int)positions[u][r].size();i++)if(m>>positions[u][r][i]&1)j|=1u<<i;return slot[u][r][j];}
 void add(int w,int em,const array<int,T>&m,Mask v[2][6][2],const Bits&d){
  array<Mask,24>key;int n=0;for(int r=0;r<2;r++)for(int k=0;k<6;k++)for(int u=0;u<2;u++)key[n++]=v[r][k][u];auto K=make_pair(key,d);auto it=index.find(K);int j;
  if(it==index.end()){j=Q.size();index[K]=j;Group q{};for(int r=0;r<2;r++)for(int k=0;k<6;k++)for(int u=0;u<2;u++)q.insideP[r][k][u]=v[r][k][u];q.cdom=d;Q.push_back(move(q));}else j=it->second;
  Desc x;x.word=w;x.em=em;for(int y=0;y<T;y++)x.m[y]=m[y];Q[j].C.push_back(x);
 }
};
struct PStats{U low=0,whole=0,ctry=0,cpass=0,sign=0,slots=0;};
bool countsOK(int cnt[4][4]){
 int sr=cnt[0][0],sj=cnt[1][1],m=cnt[0][1];
 if(!((sr==1&&sj==0&&m==8)||(sr==1&&sj==2&&m==6)||(sr==3&&sj==2&&m==4)||(sr==3&&sj==4&&m==2)))return false;
 if(!cnt[2][2]||!cnt[3][3]||cnt[2][3]%2)return false;
 for(int u=0;u<2;u++)for(int r=2;r<4;r++)if(cnt[u][r]<2||cnt[u][r]%2)return false;return true;
}
vector<Pat> patterns(const vector<string>&CW,PStats&n,bool verify,int zlo,int zhi){
 map<string,Pat>out;int pos[60][LC];for(int w=0;w<(int)CW.size();w++){int k[T]={};for(int j=0;j<LC;j++){int y=CW[w][j]-'0';pos[w][co[y]+k[y]++]=j;}}
 for(int z=zlo;z<zhi;z++){
  // Test actual role-count sums using precomputed local points before constructing grouped records.
  array<int,T>m{};int cnt[4][4]={},em=0;for(int y=0;y<T;y++){m[y]=z>>(3*y)&7;for(auto v:L[y][m[y]])cnt[v.a][v.b]++;}
  if(!countsOK(cnt))continue;int g=0;for(int i=0;i<T;i++)for(int j=i+1;j<T;j++)g=gcd(g,abs(col[i][m[i]][0]*col[j][m[j]][1]-col[i][m[i]][1]*col[j][m[j]][0]));if(g!=1)continue;n.low++;
  vector<Pt>pp,cc,mp;array<int,T>v0{},v1{},v2{},vj{};
  for(int y=0;y<T;y++){em|=neg[y][m[y]]<<y;for(auto x:NL[y][m[y]]){
    if(x.a==0&&x.b==2)v0[y]+=x.sgn;if(x.a==0&&x.b==3)v1[y]+=x.sgn;if(x.a==2&&x.b==3)v2[y]+=x.sgn;if(x.a==1&&x.b>=2)vj[y]+=(x.b==2?1:-1)*x.sgn;
    if(x.a>=2)cc.push_back(x);else {if(x.b>=2){mp.push_back(x);x.y=-1;}pp.push_back(x);}
  }}
  Bits whole=andB(andB(rowMask(v0),rowMask(v1)),andB(rowMask(v2),rowMask(vj)));
  if(hasBits(whole))n.whole++;else if(!verify)continue;
  sort(pp.begin(),pp.end(),[](auto a,auto b){return tie(a.a,a.x,a.b,a.y,a.sgn)<tie(b.a,b.x,b.b,b.y,b.sgn);});string key;for(auto v:pp){key+=char(v.a+1);key+=char(v.x+2);key+=char(v.b+1);key+=char(v.y+2);key+=char(v.sgn+2);}
  auto it=out.find(key);if(it==out.end()){Pat p;p.setup(pp);it=out.emplace(key,move(p)).first;}auto&f=it->second;
  for(int w=0;w<(int)CW.size();w++){n.ctry++;Hits hits;CC h;for(auto x:cc)addCC(h,x,pos[w],2);for(auto x:mp){int&j=hits.n[x.a][x.b-2];assert(j<8);hits.p[x.a][x.b-2][j++]=pos[w][x.y];}
   if(!half(h,hits)||!pairPass(h,false))continue;n.cpass++;
   Bits d=whole;for(int i=-1;i<h.n[0];i++)for(int j=-1;j<h.n[1];j++){array<int,T>row{};for(auto x:cc)if(x.a==2&&x.b==3&&(i<0||inside(h.ch[0][i],pos[w][x.x]))&&(j<0||inside(h.ch[1][j],pos[w][x.y])))row[ct[x.x]]+=x.sgn;d=andB(d,rowMask(row));}
   Mask insideP[2][6][2]={};for(auto x:mp)for(int k=0;k<h.n[x.b-2];k++)if(inside(h.ch[x.b-2][k],pos[w][x.y]))insideP[x.b-2][k][x.a]|=1u<<x.x;
   for(int r=0;r<2;r++)for(int k=0;k<h.n[r];k++){assert(pc(insideP[r][k][0])%2==0&&pc(insideP[r][k][1])%2==1);d=andB(d,f.slotDom(0,r,insideP[r][k][0]));}
   if(hasBits(d)){n.sign++;n.slots+=popB(d);}else if(!verify)continue;f.add(w,em,m,insideP,d);
  }
 }
 vector<Pat>M;for(auto&[k,p]:out)if(!p.Q.empty()){p.index.clear();M.push_back(move(p));}return M;
}
struct Signed{
 int pp[LP],cp[LC];map<array<int,T>,Bits>&cache;
 Signed(const string&P,const string&C,map<array<int,T>,Bits>&cache):cache(cache){int k[T]={};for(int j=0;j<LP;j++){int y=P[j]-'0';pp[po[y]+k[y]++]=j;}fill(k,k+T,0);for(int j=0;j<LC;j++){int y=C[j]-'0';cp[co[y]+k[y]++]=j;}}
 int pos(int r,int q)const{return r<2?pp[q]:cp[q];}
 Bits rowMask(array<int,T>z){
  int pivot=0;for(int y=0;y<T;y++)if(z[y]){pivot=z[y];break;}if(!pivot)return allB();if(pivot<0)for(int&x:z)x=-x;
  auto it=cache.find(z);if(it!=cache.end())return it->second;
  int L[16]={},R[16]={};for(int m=0;m<16;m++)for(int j=0;j<4;j++){L[m]+=(m>>j&1)?-z[j]:z[j];R[m]+=(m>>j&1)?-z[j+4]:z[j+4];}
  Bits b={};for(int a=0;a<16;a++)for(int e=0;e<16;e++)if(L[a]+R[e]==0){int m=a+16*e;b[m/64]|=U(1)<<(m%64);}cache[z]=b;return b;
 }
 Bits run(const array<int,T>&m){
  struct X{int x,y,t,s;};X hit[4][4][14];int nh[4][4]={};Ch ret[4][6];int nr[4]={};
  for(int t=0;t<T;t++)for(auto v:L[t][m[t]]){int x=pos(v.a,v.x),y=pos(v.b,v.y);if(v.a==v.b){assert(nr[v.a]<6);ret[v.a][nr[v.a]++]=minmax(x,y);}else{assert(nh[v.a][v.b]<14);hit[v.a][v.b][nh[v.a][v.b]++]={x,y,t,v.sgn};}}
  Bits ans=allB();array<int,T> zjc{};for(int r:{2,3})for(int k=0;k<nh[1][r];k++){auto x=hit[1][r][k];zjc[x.t]+=(r==2?1:-1)*x.s;}ans=andB(ans,rowMask(zjc));
  for(int a=0;a<4;a++)for(int b=a+1;b<4;b++){
   for(int i=-1;i<nr[a];i++)for(int j=-1;j<nr[b];j++){
    if((i<0&&a==1)||(j<0&&b==1))continue;
    array<int,T>z{};for(int k=0;k<nh[a][b];k++){auto v=hit[a][b][k];if((i<0||inside(ret[a][i],v.x))&&(j<0||inside(ret[b][j],v.y)))z[v.t]+=v.s;}
    ans=andB(ans,rowMask(z));if(!hasBits(ans))return ans;
   }
  }return ans;
 }
};


int main(int argc,char**argv){
 int color=atoi(argv[1]),p=atoi(argv[2]),lo=argc>3?atoi(argv[3]):0,hi=argc>4?atoi(argv[4]):7350;bool verify=argc>5&&atoi(argv[5]);int zlo=argc>6?atoi(argv[6]):0,zhi=argc>7?atoi(argv[7]):1<<24;assert((color==0||color==1)&&(p==1||p==3)&&0<=lo&&lo<=hi&&hi<=7350&&0<=zlo&&zlo<zhi&&zhi<=1<<24);
 initBits();for(int y=0;y<T;y++)for(int m=0;m<8;m++){L[y][m]=points(y,m);NL[y][m]=L[y][m];int A[3],AA[3];pairs(m,A,AA);int B[2]={};for(int j=0;j<3;j++){int a=A[j],b=AA[j];B[j>=3-ci[y]]+=sg(a,b);}int e=(B[0]?B[0]:B[1])<0?-1:1;neg[y][m]=e<0;col[y][m][0]=B[0]*e;col[y][m][1]=B[1]*e;for(auto&x:NL[y][m])x.sgn=(x.a==x.b&&x.a>=2)?0:x.sgn*e;}
 for(int y=0;y<T;y++){for(int j=0;j<ci[y];j++)ct[co[y]+j]=y;for(int j=0;j<3-ci[y];j++)pt[po[y]+j]=y;}
 auto PW=pwords(color),CW=cwords(color);PStats ps;auto M=patterns(CW,ps,verify,zlo,zhi);U groups=0,desc=0;for(auto&a:M){groups+=a.Q.size();for(auto&b:a.Q)desc+=b.C.size();}
 map<string,vector<int>>bundles;for(int i=0;i<(int)M.size();i++){string key;for(auto x:M[i].p)if(x.b<2){key+=char(x.a+1);key+=char(x.x+1);key+=char(x.b+1);key+=char(x.y+1);key+=char(x.sgn+2);}bundles[key].push_back(i);}U nb=bundles.size();Count n;U ppat=0,pmode=0,joins=0,verified=0,pfine=0,pslots=0,wordJoin=0;map<array<int,T>,Bits>rawCache;
 for(int w=lo;w<hi;w++){
  auto&P=PW[w];int pos[LP],nn[T]={};for(int j=0;j<LP;j++){int y=P[j]-'0';pos[po[y]+nn[y]++]=j;}POnly pon(P,p);
  unique_ptr<G>g[60];unique_ptr<Signed>sig[60];unordered_map<string,Bits>faceCache;
  for(auto&bundle:bundles){auto&represent=M[bundle.second[0]];CC h;vector<Pt>mu;for(auto x:represent.p)if(x.b<2){addCC(h,x,pos,0);if(x.a!=x.b)mu.push_back(x);}if(!pairPass(h,true))continue;ppat+=bundle.second.size();Bits pface=pon.patternDomain(represent.p,pos);if(!hasBits(pface)&&!verify)continue;Bits ppdom=allB();for(int i=-1;i<h.n[0];i++)for(int j=0;j<h.n[1];j++){array<int,T>row{};for(auto x:mu)if((i<0||inside(h.ch[0][i],pos[x.x]))&&inside(h.ch[1][j],pos[x.y]))row[pt[x.x]]+=x.sgn;ppdom=andB(ppdom,rowMask(row));}
   if(!hasBits(ppdom)&&!verify)continue;Mask virt[2][6]={};for(int u=0;u<2;u++)for(int k=0;k<h.n[u];k++)for(int e=0;e<LP;e++)if(inside(h.ch[u][k],pos[e]))virt[u][k]|=1u<<e;
   for(int idx:bundle.second){auto&f=M[idx];bool ok=true;Bits pd=ppdom;for(int u=0;u<2;u++)for(int k=0;k<h.n[u];k++)for(int r=0;r<2;r++){auto v=virt[u][k]&f.all[u][r];if(pc(v)%2)ok=false;pd=andB(pd,f.slotDom(u,r,v));}if(!ok)continue;pmode++;if(!hasBits(pd)&&!verify)continue;for(auto&q:f.Q){bool pass=true;for(int r=0;r<2;r++)for(int k=0;k<6;k++)for(int u=0;u<2;u++)for(int j=0;j<h.n[u];j++)if(pc(q.insideP[r][k][u]&virt[u][j])%2)pass=false;if(!pass)continue;
    joins+=q.C.size();Bits d=andB(pd,q.cdom);for(int r=0;r<2;r++)for(int k=0;k<6;k++)for(int u=0;u<2;u++)for(int j=0;j<h.n[u];j++)d=andB(d,f.slotDom(u,r,q.insideP[r][k][u]&virt[u][j]));
    if(hasBits(d)){n.signPass+=q.C.size();n.signSlots+=U(popB(d))*q.C.size();}else if(!verify)continue;
    Bits dPhys=andB(d,pface);if(!hasBits(dPhys)&&!verify)continue;Bits tau[256],phys[256];bool known[256]={};for(auto&s:q.C){int c=s.word;array<int,T>m{};unsigned zz=0;for(int y=0;y<T;y++){m[y]=s.m[y];zz|=m[y]<<(3*y);}if(!known[s.em]){known[s.em]=true;tau[s.em]=unnormalize(d,s.em);phys[s.em]=unnormalize(dPhys,s.em);}Bits dom=tau[s.em];
     Bits keep=phys[s.em];
     if(verify){if(!sig[c])sig[c]=make_unique<Signed>(P,CW[c],rawCache);if(dom!=sig[c]->run(m)||keep!=pon.filter(m,0,dom)){cerr<<"PATTERN MISMATCH "<<P<<" "<<CW[c]<<" "<<zz<<"\n";abort();}verified++;}
     if(!hasBits(keep))continue;pfine++;pslots+=popB(keep);if(!g[c]){g[c]=make_unique<G>(P,CW[c],p);wordJoin++;}g[c]->run(m,keep,n);
    }
   }
  }
 }
 }
 cout<<"TOTAL "<<color<<" "<<p<<" "<<lo<<" "<<hi<<" z "<<zlo<<","<<zhi<<" P "<<PW.size()<<" C "<<CW.size()<<" low "<<ps.low<<" whole "<<ps.whole<<" Ctry "<<ps.ctry<<" Cpass "<<ps.cpass<<" Csign "<<ps.sign<<" Cslots "<<ps.slots<<" bundles "<<nb<<" patterns "<<M.size()<<" groups "<<groups<<" desc "<<desc<<" words "<<U(CW.size())*(hi-lo)<<" Ppat "<<ppat<<" Pmode "<<pmode<<" joins "<<joins<<" signPass "<<n.signPass<<" signSlots "<<n.signSlots<<" Pphysical "<<pfine<<" Pslots "<<pslots<<" wordJoin "<<wordJoin<<" local "<<n.local<<" signReject "<<n.signReject<<" verified "<<verified<<" full "<<n.full<<" sphere "<<n.sphere<<" pass ";for(int j=1;j<=8;j++)cout<<n.pass[j]<<",";cout<<"\n";
}
