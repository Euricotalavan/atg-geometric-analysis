// R667 pure preserved-only overinclusive necessary diagnostic, all C words forgotten.
#include <bits/stdc++.h>
#include <immintrin.h>
using namespace std;using U=uint64_t;
const int T=8,Q=24,V=32,E=56,D=112,LP=24-LCLOSED,LC=LCLOSED;
const int pa[3]={0,0,1},pb[3]={1,2,2};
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
 struct Path{uint8_t h[D],t[D],weight[D],len[D],rim[D],outer[D];int faces=0,n2=0,n6=0,excess=0;};Path init;
 struct Local{int8_t f[D],v[D];};Local S[T][16];int order[T];
 struct Node{Path P;array<int,16> next;Node(const Path&p):P(p){next.fill(-2);}};
 vector<Node> trie;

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
   struct Ray{int o,i,n,s;};vector<Ray>R[3];for(int j=0;j<3;j++){int q=vis[y][j],a=pa[j],b=pb[j];if(m>>j&1)swap(a,b);int n=3-a-b,s=sg(a,b)*(q<L?-1:1);
    R[a].push_back({outs[q][0],ins[q][0],n,s});R[b].push_back({outs[q][1],ins[q][1],n,s});}
   for(int det=0;det<2;det++){auto&H=S[y][m+8*det];for(int v=0;v<3;v++){auto a=R[v][0],b=R[v][1];assert(R[v].size()==2&&a.n!=b.n);int s=sg(a.n,b.n)*a.s*b.s*(det?-1:1),r[4]={a.o,b.o,a.i,b.i};if(s<0)swap(r[1],r[3]);for(int j=0;j<4;j++){H.v[r[j]]=3*y+v;H.f[r[j]^1]=r[(j+1)%4];}}}
  }}
  for(int d=0;d<D;d++){init.h[d]=init.t[d]=d;init.weight[d]=wt[d];init.len[d]=1;init.rim[d]=ri[d];init.outer[d]=outMark[d];}
  for(int d=0;d<D;d++)if(base[d]>=0){bool ok=link(init,d,base[d]);assert(ok);}
  unsigned used=0;for(int i=0;i<T;i++){int best=-1,sc=-1;for(int y=0;y<T;y++)if(!(used>>y&1)){int a=0,b=0;for(int z=0;z<T;z++){b+=adj[y][z];if(used>>z&1)a+=adj[y][z];}if(10*a+b>sc){sc=10*a+b;best=y;}}order[i]=best;used|=1<<best;}
  trie.emplace_back(init);
 }
 bool link(Path&P,int d,int e)const{
  int a=P.h[d],b=P.t[e];assert(P.t[a]==d&&P.h[b]==e);
  if(a==e){assert(b==d);int m=P.weight[a],l=P.len[a],r=P.rim[a],o=P.outer[a];P.faces++;
   if(o){if(m||l!=4||r)return false;}else{if(m!=2&&m!=4&&m!=6)return false;if(m==2&&(!r||l!=4||++P.n2>1))return false;if(m==6&&++P.n6>1)return false;}return P.faces<=26;
  }
  P.excess+=max(0,(int)P.weight[a]+P.weight[e]-4)-max(0,(int)P.weight[a]-4)-max(0,(int)P.weight[e]-4);P.weight[a]+=P.weight[e];if(P.weight[a]>6||P.excess>2)return false;P.len[a]+=P.len[e];P.rim[a]|=P.rim[e];P.outer[a]|=P.outer[e];P.t[a]=b;P.h[b]=a;return true;
 }

 int extend(int node,int y,int full){
  int id=trie[node].next[full];if(id!=-2)return id;Path Q=trie[node].P;auto&H=S[y][full];bool ok=true;for(int j:dd[y])if(!link(Q,j^1,H.f[j^1])){ok=false;break;}
  if(!ok){trie[node].next[full]=-1;return -1;}id=trie.size();trie[node].next[full]=id;trie.emplace_back(Q);return id;
 }
 void tail(const array<int,T>&m,int i,const Path&P,const Bits&dom,int*rot,Count&n){
  if(i==T){n.full++;if(P.faces!=26||P.n2!=P.n6)return;n.sphere++;cout<<"SURVIVE "<<p<<" "<<word<<" "<<P.faces<<","<<P.n2<<" ";for(int y=0;y<T;y++)cout<<m[y]+8*rot[y]<<",";cout<<"\n";return;}
  int y=order[i];for(int d=0;d<2;d++){Bits nd=andB(dom,Dbit[y][d]);if(!hasBits(nd)){n.signReject++;continue;}n.local++;Path Q=P;auto&H=S[y][m[y]+8*d];bool ok=true;for(int j:dd[y])if(!link(Q,j^1,H.f[j^1])){ok=false;break;}if(!ok)continue;n.pass[i+1]++;rot[y]=d;tail(m,i+1,Q,nd,rot,n);}
 }
 void prefix(const array<int,T>&m,int i,int node,const Bits&dom,int*rot,Count&n){
  if(i==4){tail(m,i,trie[node].P,dom,rot,n);return;}int y=order[i];for(int d=0;d<2;d++){Bits nd=andB(dom,Dbit[y][d]);if(!hasBits(nd)){n.signReject++;continue;}n.local++;int next=extend(node,y,m[y]+8*d);if(next<0)continue;n.pass[i+1]++;rot[y]=d;prefix(m,i+1,next,nd,rot,n);}
 }
 void run(const array<int,T>&m,const Bits&dom,Count&n){
  // Formal graph is connected: actual low counts give RJ crossing and each C role at least 2 R crossings; E0 arms attach cuff.
  // All four individual normalized member traces are connected under any local mask.
  n.connected++;int r[T];prefix(m,0,0,dom,r,n);
 }

};


using Mask=unsigned;
struct Pt{int a,x,b,y,sgn;};
int ci[T],po[T],co[T];
vector<Pt> points(int y,int m){
 struct End{int r,q,h,e;};vector<End>V[3];for(int j=0;j<3;j++){int a=pa[j],b=pb[j];if(m>>j&1)swap(a,b);int c=j>=3-ci[y],k=c?co[y]+j-3+ci[y]:po[y]+j,h=3-a-b,e=(c?1:-1)*sg(a,b);V[a].push_back({2*c,k,h,e});V[b].push_back({2*c+1,k,h,e});}
 vector<Pt>ret;for(auto&v:V){auto a=v[0],b=v[1];if(tie(a.r,a.q)>tie(b.r,b.q))swap(a,b);ret.push_back({a.r,a.q,b.r,b.q,sg(a.h,b.h)*a.e*b.e});}return ret;
}
vector<Pt> L[T][8];
vector<string> perms(string s){vector<string>o;sort(s.begin(),s.end());do{o.push_back(s);}while(next_permutation(s.begin(),s.end()));return o;}
string zip(const string&a,const string&b){assert(a.size()==b.size());string w;for(int j=0;j<(int)a.size();j++){w+=a[j];w+=b[j];}return w;}
vector<string> parityWords(int a){string w;for(int y=a;y<a+4;y++)w+=string(3-ci[y],char('0'+y));vector<string>o;for(auto&s:perms(w)){bool ok=true;for(int y=a;y<a+4;y++)for(int z=y+1;z<a+4;z++)if(ci[y]==ci[z]&&ci[y]<3&&s.find(char('0'+y))>s.find(char('0'+z)))ok=false;if(ok)o.push_back(s);}return o;}
vector<string> pwords(int c){vector<string>o;auto X=parityWords(0),Y=parityWords(4);for(auto&a:X)for(auto&b:Y)o.push_back(c?zip(b,a):zip(a,b));return o;}
Mask interval(int a,int b){if(a>b)swap(a,b);assert(a<b);return ((1u<<b)-1)^((1u<<(a+1))-1);}
struct CC{int n[2]={},nm=0;Mask ch[2][6]={};Ch mu[14];};
void append(CC&t,const CC&s){for(int r=0;r<2;r++)for(int i=0;i<s.n[r];i++){assert(t.n[r]<6);t.ch[r][t.n[r]++]=s.ch[r][i];}for(int i=0;i<s.nm;i++){assert(t.nm<14);t.mu[t.nm++]=s.mu[i];}}
void addCC(CC&t,Pt v,const int*pos,int off){int x=pos[v.x],y=pos[v.y];if(v.a==v.b){int r=v.a-off;t.ch[r][t.n[r]++]=interval(x,y);}else{assert(v.a==off&&v.b==off+1);t.mu[t.nm++]={x,y};}}
bool half(const CC&a,const Mask*R,const Mask*J){for(int r=0;r<2;r++)for(int i=0;i<a.n[r];i++)if(pc(a.ch[r][i]&R[r])%2||pc(a.ch[r][i]&J[r])%2!=1)return false;return true;}
bool pairPass(const CC&a,bool open){
 if(!a.n[0]||(!open&&!a.n[1])||a.nm%2)return false;
 for(int r=0;r<2;r++)for(int i=0;i<a.n[r];i++){Mask v=a.ch[r][i];assert(v);int h=0;for(int j=0;j<a.n[r];j++)if(i!=j){Mask w=a.ch[r][j];assert(w);int l=__builtin_ctz(w)-1,u=32-__builtin_clz(w);h^=((v>>l)^(v>>u))&1;}if(h!=(open?r:0))return false;
  int q=0;for(int k=0;k<a.nm;k++)q^=(v>>(r?a.mu[k].second:a.mu[k].first))&1;if(q!=(open?(r^1):0))return false;
 }
 for(int i=0;i<a.n[0];i++)for(int j=0;j<a.n[1];j++){int h=0;for(int k=0;k<a.nm;k++){auto[x,y]=a.mu[k];h^=((a.ch[0][i]>>x)&(a.ch[1][j]>>y)&1);}if(h)return false;}return true;
}
vector<Pt> NL[T][8];int neg[T][8],ct[LC],pt[LP],col[T][8][2];
unordered_map<unsigned,Bits> normalizedCache;
Bits rowMask(int*z){int pivot=0;for(int y=0;y<T;y++)if(z[y]){pivot=z[y];break;}if(!pivot)return allB();unsigned key=0;for(int y=0;y<T;y++){assert(abs(z[y])<=3);key|=(3+(pivot<0?-z[y]:z[y]))<<(3*y);}auto it=normalizedCache.find(key);if(it!=normalizedCache.end())return it->second;Bits b={};for(int m=0;m<256;m++){int a=0;for(int y=0;y<T;y++)a+=(m>>y&1)?-z[y]:z[y];if(!a)b[m/64]|=U(1)<<(m%64);}normalizedCache[key]=b;return b;}

Bits unnormalize(Bits d,int em){
 const U mask[6]={0x5555555555555555ULL,0x3333333333333333ULL,0x0f0f0f0f0f0f0f0fULL,0x00ff00ff00ff00ffULL,0x0000ffff0000ffffULL,0x00000000ffffffffULL};
 for(int k=0;k<6;k++)if(em>>k&1){int sh=1<<k;U m=mask[k];for(U&v:d)v=((v&m)<<sh)|((v&~m)>>sh);}
 if(em&64){swap(d[0],d[1]);swap(d[2],d[3]);}if(em&128){swap(d[0],d[2]);swap(d[1],d[3]);}return d;
}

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
   for(int j=0;j<3;j++){int a=pa[j],b=pb[j];if(m>>j&1)swap(a,b);int n=3-a-b,c=j>=(int)vis[y].size(),s=sg(a,b)*(c?1:-1),q=c?-1:vis[y][j];
    R[a].push_back({c?-1:out[q][0],c?-1:in[q][0],n,s});
    R[b].push_back({c?-1:out[q][1],c?-1:in[q][1],n,s});
   }
   for(int d=0;d<2;d++)for(int v=0;v<3;v++){auto a=R[v][0],b=R[v][1];int sign=sg(a.n,b.n)*a.s*b.s*(d?-1:1),ray[4]={a.o,b.o,a.i,b.i};if(sign<0)swap(ray[1],ray[3]);for(int j=0;j<4;j++)if(ray[j]>=0)F[y][m+8*d][ray[j]^1]=ray[(j+1)%4];}
  }
 }
 bool testf(const int*f)const{int pr[N];fill(pr,pr+N,-1);int h[N],pp=0;copy(f,f+N,h);for(int y=0;y<T;y++)for(int q:dd[y]){if(f[q^1]<0){assert(through[q]>=0);h[q^1]=through[q];}else pp++;}assert(pp%4==0);bool seen[N]={};int nf=0;for(int i=0;i<N;i++)if(!seen[i]){nf++;int j=i;do{assert(j>=0&&j<N&&!seen[j]);seen[j]=true;j=h[j];}while(j!=i);}if(nf!=2+pp/4)return false;
  for(int d=0;d<N;d++){assert(f[d]>=-1);if(f[d]>=0){assert(pr[f[d]]==-1);pr[f[d]]=d;}}
  bool done[N]={};int ex=0,n2=0,n6=0;
  auto walk=[&](int i,bool cyc){int d=i,w=0,l=0,r=0,o=0;while(d>=0&&!done[d]){done[d]=true;w+=wt[d];l++;r|=rim[d];o|=outer[d];d=f[d];}
   if(cyc){assert(d==i);if(o){if(w||l!=4||r)return false;}else{if(w!=2&&w!=4&&w!=6)return false;if(w==2&&(!r||l!=4||++n2>1))return false;if(w==6&&++n6>1)return false;}}
   else{assert(d==-1);w++;} // terminal edge into a C half-edge, with one true ordinary source weight.
   if(w>6)return false;ex+=max(0,w-4);return ex<=2;
  };
  for(int d=0;d<N;d++)if(pr[d]<0&&!done[d])if(!walk(d,false))return false;
  for(int d=0;d<N;d++)if(!done[d])if(!walk(d,true))return false;return true;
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


struct Profile{string a,b;int N;vector<array<int,3>> modes;};
Profile R[12]={
{"0310","0310",11025,{{2,0,4},{2,2,2},{4,0,2}}},
{"0310","1120",22050,{{1,0,6},{1,2,4},{1,4,2},{3,0,4},{3,2,2}}},
{"0310","1201",11025,{{2,0,6},{2,2,4},{2,4,2},{4,2,2}}},
{"0310","2011",7350,{{1,0,8},{1,2,6},{3,2,4},{3,4,2}}},
{"1120","1120",44100,{{2,0,6},{2,2,4},{2,4,2},{4,2,2}}},
{"1120","1201",22050,{{1,0,8},{1,2,6},{3,2,4},{3,4,2}}},
{"1120","2011",14700,{{2,2,6}}},
{"1201","1201",11025,{{2,2,6},{4,4,2}}},
{"0400","2020",29400,{{2,0,8},{2,2,6},{2,4,4},{4,2,4}}},
{"1210","1210",705600,{{2,0,8},{2,2,6},{2,4,4},{4,2,4}}},
{"1210","2020",235200,{{1,0,10},{1,2,8},{3,2,6},{3,4,4}}},
{"1210","2101",235200,{{2,2,8},{4,4,4}}}
};
string recKey(vector<Pt> a){string k;for(auto x:a){k+=char(x.a+1);k+=char(x.x+1);k+=char(x.b+1);k+=char(x.y+1);k+=char(x.sgn+2);}return k;}
vector<vector<Pt>> recs(int y){
 map<string,vector<Pt>> M;
 for(int m=0;m<8;m++){
  vector<Pt> q;for(auto x:points(y,m))if(x.b<2)q.push_back(x);
  sort(q.begin(),q.end(),[](auto a,auto b){return tie(a.a,a.x,a.b,a.y,a.sgn)<tie(b.a,b.x,b.b,b.y,b.sgn);});
  if(!q.empty()&&q[0].sgn<0)for(auto&x:q)x.sgn=-x.sgn;
  M.emplace(recKey(q),q);
 }
 vector<vector<Pt>>r;for(auto&[k,q]:M)r.push_back(q);return r;
}

struct Signed{
 int pp[LP],cp[LC];unordered_map<unsigned,Bits>&cache;
 Signed(const string&P,const string&C,unordered_map<unsigned,Bits>&cache):cache(cache){int k[T]={};for(int j=0;j<LP;j++){int y=P[j]-'0';pp[po[y]+k[y]++]=j;}fill(k,k+T,0);for(int j=0;j<LC;j++){int y=C[j]-'0';cp[co[y]+k[y]++]=j;}}
 int pos(int r,int q)const{return r<2?pp[q]:cp[q];}
 Bits rowMask(int*z){
  int pivot=0;for(int y=0;y<T;y++)if(z[y]){pivot=z[y];break;}if(!pivot)return allB();
  unsigned key=0;for(int y=0;y<T;y++){assert(abs(z[y])<=3);key|=(3+(pivot<0?-z[y]:z[y]))<<(3*y);}
  auto it=cache.find(key);if(it!=cache.end())return it->second;Bits b={};for(int m=0;m<256;m++){int a=0;for(int y=0;y<T;y++)a+=(m>>y&1)?-z[y]:z[y];if(!a)b[m/64]|=U(1)<<(m%64);}cache[key]=b;return b;
 }
 Bits run(const array<int,T>&m){
  struct X{int x,y,t,s;};X hit[4][4][14];int nh[4][4]={};Mask ret[4][6];int nr[4]={};
  for(int t=0;t<T;t++)for(auto v:L[t][m[t]]){int x=pos(v.a,v.x),y=pos(v.b,v.y);if(v.a==v.b){assert(nr[v.a]<6);ret[v.a][nr[v.a]++]=interval(x,y);}else{assert(nh[v.a][v.b]<14);hit[v.a][v.b][nh[v.a][v.b]++]={x,y,t,v.sgn};}}
  Bits ans=allB();int zjc[T]={};for(int r:{2,3})for(int k=0;k<nh[1][r];k++){auto x=hit[1][r][k];zjc[x.t]+=(r==2?1:-1)*x.s;}ans=andB(ans,rowMask(zjc));
  // Full R, C0, C1 are closed cycles (R closed outside); never impose full J zero.
  for(int a=0;a<4;a++)for(int b=a+1;b<4;b++){
   for(int i=-1;i<nr[a];i++)for(int j=-1;j<nr[b];j++){
    if((i<0&&a==1)||(j<0&&b==1))continue;
    int z[T]={};for(int k=0;k<nh[a][b];k++){auto v=hit[a][b][k];if((i<0||(ret[a][i]>>v.x&1))&&(j<0||(ret[b][j]>>v.y&1)))z[v.t]+=v.s;}
    ans=andB(ans,rowMask(z));if(!hasBits(ans))return ans;
   }
  }return ans;
 }
};



vector<string> cparity(int a){string w;for(int y=a;y<a+4;y++)w+=string(ci[y],char('0'+y));return perms(w);}
bool canonicalC(const string&w){for(int a=0;a<LC;a+=2)for(int d:{1,-1}){for(int j=0;j<LC;j++){char x=w[(a+d*j+LC)%LC];if(x<w[j])return false;if(x>w[j])break;}}return true;}
vector<string> cwords(int c){vector<string>o;auto X=cparity(0),Y=cparity(4);for(auto&a:X)for(auto&b:Y){string w=c?zip(b,a):zip(a,b);if(canonicalC(w))o.push_back(w);}return o;}
vector<Pt> pure(int y,int m,bool&flip){vector<Pt>q;for(auto x:L[y][m])if(x.b<2)q.push_back(x);sort(q.begin(),q.end(),[](auto a,auto b){return tie(a.a,a.x,a.b,a.y,a.sgn)<tie(b.a,b.x,b.b,b.y,b.sgn);});flip=!q.empty()&&q[0].sgn<0;if(flip)for(auto&x:q)x.sgn=-x.sgn;return q;}
struct Ext{array<int,T> m;int flip;Bits whole;};
bool modeC(int cnt[4][4]){if(!cnt[2][2]||!cnt[3][3]||cnt[2][3]%2)return false;for(int a=0;a<2;a++)for(int b=2;b<4;b++)if(cnt[a][b]<2||cnt[a][b]%2)return false;return true;}
vector<Ext> extensions(const vector<Pt>&q){
 vector<pair<int,bool>> M[T];for(int y=0;y<T;y++){vector<Pt>p;for(auto x:q)if(pt[x.x]==y)p.push_back(x);auto k=recKey(p);for(int m=0;m<8;m++){bool flip;auto t=pure(y,m,flip);if(recKey(t)==k)M[y].push_back({m,flip});}assert(!M[y].empty());}
 vector<Ext>o;array<int,T>m{};function<void(int,int)>rec=[&](int y,int f){if(y<T){for(auto[mm,flip]:M[y]){m[y]=mm;rec(y+1,f+(int(flip)<<y));}return;}
 int cnt[4][4]={},B[T][2]={};
 int v[4][T]={};
 for(int y=0;y<T;y++){
  for(int j=0;j<3;j++){int a=pa[j],b=pb[j];if(m[y]>>j&1)swap(a,b);B[y][j>=3-ci[y]]+=sg(a,b);}
  for(auto x:L[y][m[y]]){cnt[x.a][x.b]++;if(x.a==0&&x.b==2)v[0][y]+=x.sgn;if(x.a==0&&x.b==3)v[1][y]+=x.sgn;if(x.a==2&&x.b==3)v[2][y]+=x.sgn;if(x.a==1&&x.b>=2)v[3][y]+=(x.b==2?1:-1)*x.sgn;}
 }
 if(!modeC(cnt))return;int g=0;for(int i=0;i<T;i++)for(int j=i+1;j<T;j++)g=gcd(g,abs(B[i][0]*B[j][1]-B[i][1]*B[j][0]));if(g!=1)return;
 Bits d=allB();for(int j=0;j<4;j++)d=andB(d,rowMask(v[j]));if(hasBits(d))o.push_back({m,f,d});
 };rec(0,0);return o;
}
bool mixedParity(const array<int,T>&m,const int*pp,const int*cp,const CC&P){
 CC C;
 Mask Pmix[2][2]={},Cmix[2][2]={};vector<array<int,4>>X;
 for(int y=0;y<T;y++)for(auto x:L[y][m[y]]){if(x.a>=2)addCC(C,x,cp,2);else if(x.b>=2){int a=x.a,b=x.b-2,i=pp[x.x],j=cp[x.y];Pmix[a][b]|=1u<<i;Cmix[a][b]|=1u<<j;X.push_back({a,b,i,j});}}
 if(!pairPass(C,false))return false;
 for(int a=0;a<2;a++)for(int b=0;b<2;b++){for(int i=0;i<P.n[a];i++)if(pc(P.ch[a][i]&Pmix[a][b])%2)return false;for(int j=0;j<C.n[b];j++)if(pc(C.ch[b][j]&Cmix[a][b])%2!=a)return false;for(int i=0;i<P.n[a];i++)for(int j=0;j<C.n[b];j++){int z=0;for(auto t:X)if(t[0]==a&&t[1]==b)z^=((P.ch[a][i]>>t[2])&(C.ch[b][j]>>t[3])&1);if(z)return false;}}
 return true;
}
int main(int argc,char**argv){
 int f=atoi(argv[1]),color=atoi(argv[2]),p=argc>3?atoi(argv[3]):1;assert(f>=0&&f<12&&(f<8?LC==10:LC==8)&&(color==0||color==1)&&(p==1||p==3));
 auto F=R[f];int k=0,cp=0,pp=0;for(string s:{F.a,F.b})for(int i=0;i<4;i++)for(int j=0;j<s[i]-'0';j++){ci[k]=i;po[k]=pp;co[k]=cp;for(int v=0;v<3-i;v++)pt[pp+v]=k;pp+=3-i;cp+=i;k++;}
 assert(k==8&&pp==LP&&cp==LC);
 vector<vector<Pt>> Ls[T];U prod=1;for(int y=0;y<T;y++){Ls[y]=recs(y);prod*=Ls[y].size();}
 vector<vector<Pt>> pats;vector<Pt> buf;
 function<void(int,array<int,3>)>rec=[&](int y,array<int,3>m){if(y==T){if(find(F.modes.begin(),F.modes.end(),m)!=F.modes.end())pats.push_back(buf);return;}for(auto&q:Ls[y]){auto n=m;for(auto x:q)n[x.a==x.b?x.a:2]++;int j=buf.size();buf.insert(buf.end(),q.begin(),q.end());rec(y+1,n);buf.resize(j);}};rec(0,{});
 initBits();for(int y=0;y<T;y++)for(int m=0;m<8;m++)L[y][m]=points(y,m);auto PW=pwords(color);assert(PW.size()==F.N);auto CW=cwords(color);int Cnum[12]={360,180,120,60,92,60,32,40,18,18,10,6};assert(CW.size()==Cnum[f]);vector<array<int,LC>>cpos(CW.size());for(int i=0;i<(int)CW.size();i++){int k[T]={};for(int j=0;j<LC;j++){int y=CW[i][j]-'0';cpos[i][co[y]+k[y]++]=j;}}int lo=argc>4?atoi(argv[4]):0,hi=argc>5?atoi(argv[5]):PW.size();assert(0<=lo&&lo<=hi&&hi<=PW.size());
 U parity=0,signedWords=0,physical=0,slots=0,physSlots=0;bool witness=false;map<string,vector<Ext>> cache;unordered_map<unsigned,Bits>rawCache;Count n;U ext=0,extSlots=0,cTry=0,cParity=0,cSigned=0,cSlots=0,graphWords=0,verified=0;
 for(int w=lo;w<hi;w++){
  auto&P=PW[w];int pos[LP],nn[T]={};for(int j=0;j<LP;j++){int y=P[j]-'0';pos[po[y]+nn[y]++]=j;}
  POnly pon(P,p);
  for(auto&q:pats){CC h;vector<Pt>mu;for(auto x:q){addCC(h,x,pos,0);if(x.a!=x.b)mu.push_back(x);}if(!pairPass(h,true))continue;parity++;
  Bits dom=allB();for(int i=-1;i<h.n[0];i++)for(int j=0;j<h.n[1];j++){int row[T]={};for(auto x:mu)if((i<0||(h.ch[0][i]>>pos[x.x]&1))&&(h.ch[1][j]>>pos[x.y]&1))row[pt[x.x]]+=x.sgn;dom=andB(dom,rowMask(row));}
  if(!hasBits(dom))continue;signedWords++;slots+=popB(dom);
  Bits keep=andB(dom,pon.patternDomain(q,pos));if(!hasBits(keep))continue;physical++;physSlots+=popB(keep);

  string key=recKey(q);auto it=cache.find(key);if(it==cache.end())it=cache.emplace(key,extensions(q)).first;
  vector<unique_ptr<G>> graph(CW.size());vector<unique_ptr<Signed>>sig(CW.size());
  for(auto&x:it->second){Bits d=andB(unnormalize(keep,x.flip),x.whole);if(!hasBits(d))continue;ext++;extSlots+=popB(d);assert(d==pon.filter(x.m,0,d));verified++;
    for(int c=0;c<(int)CW.size();c++){cTry++;if(!mixedParity(x.m,pos,cpos[c].data(),h))continue;cParity++;if(!sig[c])sig[c]=make_unique<Signed>(P,CW[c],rawCache);Bits r=andB(d,sig[c]->run(x.m));if(!hasBits(r))continue;cSigned++;cSlots+=popB(r);if(!graph[c]){graph[c]=make_unique<G>(P,CW[c],p);graphWords++;}graph[c]->run(x.m,r,n);}
  }

  }
 }
 cout<<"TOTAL "<<f<<" "<<F.a<<"-"<<F.b<<" "<<color<<" "<<p<<" lo "<<lo<<" hi "<<hi<<" P "<<PW.size()<<" local ";for(auto&q:Ls)cout<<q.size()<<",";cout<<" product "<<prod<<" modes "<<pats.size()<<" words "<<U(hi-lo)*pats.size()<<" parity "<<parity<<" signed "<<signedWords<<" slots "<<slots<<" physical "<<physical<<" physSlots "<<physSlots<<" C "<<CW.size()<<" ext "<<ext<<" extSlots "<<extSlots<<" verified "<<verified<<" cTry "<<cTry<<" cParity "<<cParity<<" cSigned "<<cSigned<<" cSlots "<<cSlots<<" graphWords "<<graphWords<<" local "<<n.local<<" full "<<n.full<<" sphere "<<n.sphere<<" connected "<<n.connected<<"\n";
}