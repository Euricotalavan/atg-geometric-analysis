// R662 actual E-zero t8 rank-two L14 sparse mixed split 0130|1102 or 1021|0211 and reverses.
// Factorized true return masks, signed determinant domain, actual marked physical faces.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
const int T=8,Q=24,V=32,E=56,D=112;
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
 struct Path{uint8_t h[D],t[D],weight[D],len[D],rim[D],outer[D];int faces=0,n2=0,n6=0;};Path init;
 struct Local{int8_t f[D],v[D];};Local S[T][16];int order[T];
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
 }
 bool link(Path&P,int d,int e)const{
  int a=P.h[d],b=P.t[e];assert(P.t[a]==d&&P.h[b]==e);
  if(a==e){assert(b==d);int m=P.weight[a],l=P.len[a],r=P.rim[a],o=P.outer[a];P.faces++;
   if(o){if(m||l!=4||r)return false;}else{if(m!=2&&m!=4&&m!=6)return false;if(m==2&&(!r||l!=4||++P.n2>1))return false;if(m==6&&++P.n6>1)return false;}return P.faces<=26;
  }
  P.weight[a]+=P.weight[e];if(P.weight[a]>6)return false;P.len[a]+=P.len[e];P.rim[a]|=P.rim[e];P.outer[a]|=P.outer[e];P.t[a]=b;P.h[b]=a;return true;
 }
 void rec(const array<int,T>&m,int i,const Path&P,const Bits&dom,int*rot,Count&n){
  if(i==T){n.full++;if(P.faces!=26||P.n2!=P.n6)return;n.sphere++;cout<<"SURVIVE "<<p<<" "<<word<<" "<<P.faces<<","<<P.n2<<" ";for(int y=0;y<T;y++)cout<<m[y]+8*rot[y]<<",";cout<<"\n";return;}
  int y=order[i];for(int d=0;d<2;d++){Bits nd=andB(dom,Dbit[y][d]);if(!hasBits(nd)){n.signReject++;continue;}n.local++;Path Q=P;auto&H=S[y][m[y]+8*d];bool ok=true;for(int j:dd[y])if(!link(Q,j^1,H.f[j^1])){ok=false;break;}if(!ok)continue;n.pass[i+1]++;rot[y]=d;rec(m,i+1,Q,nd,rot,n);}
 }
 void run(const array<int,T>&m,const Bits&dom,Count&n){
  int uf[V];iota(uf,uf+V,0);auto find=[&](int x){while(x!=uf[x])x=uf[x];return x;};auto v=[&](int d){return which[d]<0?baseV[d]:(int)S[which[d]][m[which[d]]].v[d];};for(int i=0;i<E;i++)uf[find(v(2*i))]=find(v(2*i+1));for(int i=1;i<V;i++)if(find(i)!=find(0))return;n.connected++;int r[T];rec(m,0,init,dom,r,n);
 }
};


using Mask=unsigned;
struct Pt{int a,x,b,y,sgn;};
const int ci[T]={0,1,1,2,2,2,3,3},po[T]={0,3,5,7,8,9,10,10},co[T]={0,0,1,2,4,6,8,11};
vector<Pt> points(int y,int m){
 struct End{int r,q,h,e;};vector<End>V[3];for(int j=0;j<3;j++){int a=pa[j],b=pb[j];if(m>>j&1)swap(a,b);int c=j>=3-ci[y],k=c?co[y]+j-3+ci[y]:po[y]+j,h=3-a-b,e=(c?1:-1)*sg(a,b);V[a].push_back({2*c,k,h,e});V[b].push_back({2*c+1,k,h,e});}
 vector<Pt>ret;for(auto&v:V){auto a=v[0],b=v[1];if(tie(a.r,a.q)>tie(b.r,b.q))swap(a,b);ret.push_back({a.r,a.q,b.r,b.q,sg(a.h,b.h)*a.e*b.e});}return ret;
}
vector<Pt> L[T][8];
vector<string> perms(string s){vector<string>o;sort(s.begin(),s.end());do{o.push_back(s);}while(next_permutation(s.begin(),s.end()));return o;}
string zip(const string&a,const string&b){assert(a.size()==b.size());string w;for(int j=0;j<(int)a.size();j++){w+=a[j];w+=b[j];}return w;}
vector<string> pwords(int j,int c){vector<string>o;if(!j){for(auto&a:perms("11345"))if(a.find('3')<a.find('4')&&a.find('4')<a.find('5'))for(auto&b:perms("00022"))o.push_back(c?zip(b,a):zip(a,b));}else{for(auto&a:perms("00034"))if(a.find('3')<a.find('4'))for(auto&b:perms("11225"))if(b.find('1')<b.find('2'))o.push_back(c?zip(b,a):zip(a,b));}assert(o.size()==(j?150:100));return o;}
bool canonC(const string&w,int j){if(!j&&w.find('6')>w.find('7'))return false;for(int a=0;a<14;a+=2)for(int d:{1,-1}){char fst=0;for(int k=0;k<14;k++){char x=w[(a+d*k+14)%14];if(!j&&(x=='6'||x=='7')){if(!fst)fst=x;x=(x==fst?'6':'7');}if(x<w[k])return false;if(x>w[k])break;}}return true;}
vector<string> cwords(int j,int c){vector<string>o;auto X=perms(j?"3344666":"1334455"),Y=perms(j?"1255777":"2666777");for(auto&a:X)for(auto&b:Y){string w=c?zip(b,a):zip(a,b);if(canonC(w,j))o.push_back(w);}assert(o.size()==(j?6300:3162));return o;}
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
struct PState{int word;array<int,T> masks;Mask insideC[2][2][2]={};};
struct Pat{vector<Pt> c;vector<PState> P;};
vector<Pat> patterns(const vector<string>&PW,U&low){
 map<string,Pat> out;low=0;int pos[150][10];for(int w=0;w<(int)PW.size();w++){int k[T]={};for(int j=0;j<10;j++){int y=PW[w][j]-'0';pos[w][po[y]+k[y]++]=j;}}
 for(int z=0;z<(1<<18);z++){
  array<int,T>m{};vector<Pt> pp,cc,mp;int cnt[4][4]={};
  for(int y=0;y<6;y++){m[y]=(z>>(3*y))&7;for(auto v:L[y][m[y]]){cnt[v.a][v.b]++;if(v.b<2)pp.push_back(v);else {if(v.a<2){mp.push_back(v);v.x=-1;}cc.push_back(v);}}}
  if(cnt[0][0]!=1||!((cnt[0][1]==2&&cnt[1][1]==2)||(cnt[0][1]==4&&cnt[1][1]==0)))continue;
  if(cnt[0][2]<2||cnt[0][3]<2||cnt[1][2]<2||cnt[1][3]<2||cnt[0][2]%2||cnt[0][3]%2||cnt[1][2]%2||cnt[1][3]%2)continue;low++;
  sort(cc.begin(),cc.end(),[](auto a,auto b){return tie(a.a,a.x,a.b,a.y)<tie(b.a,b.x,b.b,b.y);});string key;for(auto v:cc){key+=char(v.a+1);key+=char(v.x+2);key+=char(v.b+1);key+=char(v.y+2);}
  for(int w=0;w<(int)PW.size();w++){CC f;for(auto x:pp)addCC(f,x,pos[w],0);assert(f.n[0]==1&&((f.n[1]==2&&f.nm==2)||(f.n[1]==0&&f.nm==4)));if(!pairPass(f,true))continue;
   PState s;s.word=w;s.masks=m;for(auto x:mp)for(int i=0;i<f.n[x.a];i++)if(f.ch[x.a][i]>>pos[w][x.x]&1)s.insideC[x.a][i][x.b-2]|=1u<<x.y;
   bool ok=true;for(int r=0;r<2;r++)for(int i=0;i<2;i++)for(int c=0;c<2;c++)if(pc(s.insideC[r][i][c])%2)ok=false;
   if(ok){auto&f=out[key];f.c=cc;f.P.push_back(s);}
  }
 }
 vector<Pat>r;for(auto&[k,v]:out)r.push_back(move(v));return r;
}
struct Signed{
 int pp[10],cp[14];unordered_map<unsigned,Bits>&cache;
 Signed(const string&P,const string&C,unordered_map<unsigned,Bits>&cache):cache(cache){int k[T]={};for(int j=0;j<10;j++){int y=P[j]-'0';pp[po[y]+k[y]++]=j;}fill(k,k+T,0);for(int j=0;j<14;j++){int y=C[j]-'0';cp[co[y]+k[y]++]=j;}}
 int pos(int r,int q)const{return r<2?pp[q]:cp[q];}
 Bits rowMask(int*z){
  int pivot=0;for(int y=0;y<T;y++)if(z[y]){pivot=z[y];break;}if(!pivot)return allB();
  unsigned key=0;for(int y=0;y<T;y++){assert(abs(z[y])<=3);key|=(3+(pivot<0?-z[y]:z[y]))<<(3*y);}
  auto it=cache.find(key);if(it!=cache.end())return it->second;Bits b={};for(int m=0;m<256;m++){int a=0;for(int y=0;y<T;y++)a+=(m>>y&1)?-z[y]:z[y];if(!a)b[m/64]|=U(1)<<(m%64);}cache[key]=b;return b;
 }
 Bits run(const array<int,T>&m){
  struct X{int x,y,t,s;};X hit[4][4][14];int nh[4][4]={};Mask ret[4][6];int nr[4]={};
  for(int t=0;t<T;t++)for(auto v:L[t][m[t]]){int x=pos(v.a,v.x),y=pos(v.b,v.y);if(v.a==v.b){assert(nr[v.a]<6);ret[v.a][nr[v.a]++]=interval(x,y);}else{assert(nh[v.a][v.b]<14);hit[v.a][v.b][nh[v.a][v.b]++]={x,y,t,v.sgn};}}
  Bits ans=allB();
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
int main(int argc,char**argv){
 int prof=atoi(argv[1]),color=atoi(argv[2]),p=atoi(argv[3]),lo=argc>4?atoi(argv[4]):0,hi=argc>5?atoi(argv[5]):(prof?6300:3162);assert((prof==0||prof==1)&&(color==0||color==1)&&(p==1||p==3)&&lo>=0&&hi<=(prof?6300:3162)&&lo<=hi);
 initBits();for(int y=0;y<T;y++)for(int m=0;m<8;m++)L[y][m]=points(y,m);
 auto PW=pwords(prof,color),CW=cwords(prof,color);U low=0;auto M=patterns(PW,low);U plist=0;for(auto&a:M)plist+=a.P.size();U cpat=0,cmode=0,joins=0,gwords=0;Count n;unordered_map<unsigned,Bits> cache;
 for(int w=lo;w<hi;w++){
  auto&C=CW[w];int pos[14],nn[T]={};for(int j=0;j<14;j++){int y=C[j]-'0';pos[co[y]+nn[y]++]=j;}
  CC H[2][8];for(int y=6;y<8;y++)for(int m=0;m<8;m++)for(auto a:L[y][m])addCC(H[y-6][m],a,pos,2);
  unique_ptr<G>g[150];unique_ptr<Signed>sig[150];
  for(auto&pat:M){Mask R[2]={},J[2]={};CC base;
   for(auto a:pat.c){if(a.a<2)(a.a?J:R)[a.b-2]|=1u<<pos[a.y];else addCC(base,a,pos,2);}
   if(!half(base,R,J))continue;cpat++;
   int choices[2][8],z[2]={};for(int j=0;j<2;j++)for(int m=0;m<8;m++)if(half(H[j][m],R,J))choices[j][z[j]++]=m;
   for(int i=0;i<z[0];i++)for(int j=0;j<z[1];j++){
    int a=choices[0][i],b=choices[1][j];CC h=base;append(h,H[0][a]);append(h,H[1][b]);if(!pairPass(h,false))continue;cmode++;
    Mask virt[2][6]={};for(int r=0;r<2;r++)for(int t=0;t<h.n[r];t++)for(int e=0;e<8;e++)if(h.ch[r][t]>>pos[e]&1)virt[r][t]|=1u<<e;
    for(auto&s:pat.P){bool ok=true;for(int u=0;u<2;u++)for(int k=0;k<2;k++)for(int r=0;r<2;r++)for(int t=0;t<h.n[r];t++)if(pc(virt[r][t]&s.insideC[u][k][r])%2)ok=false;if(!ok)continue;
     joins++;int x=s.word;auto m=s.masks;m[6]=a;m[7]=b;if(!sig[x])sig[x]=make_unique<Signed>(PW[x],C,cache);Bits dom=sig[x]->run(m);if(!hasBits(dom))continue;n.signPass++;n.signSlots+=popB(dom);
     if(!g[x]){g[x]=make_unique<G>(PW[x],C,p);gwords++;}g[x]->run(m,dom,n);
    }
   }
  }
 }
 cout<<"TOTAL "<<prof<<" "<<color<<" "<<p<<" "<<lo<<" "<<hi<<" P "<<PW.size()<<" C "<<CW.size()<<" low "<<low<<" patterns "<<M.size()<<" Plow "<<plist<<" words "<<U(PW.size())*(hi-lo)<<" cpat "<<cpat<<" Cmode "<<cmode<<" joins "<<joins<<" signPass "<<n.signPass<<" signSlots "<<n.signSlots<<" wordJoin "<<gwords<<" physicalconn "<<n.connected<<" local "<<n.local<<" signReject "<<n.signReject<<" full "<<n.full<<" sphere "<<n.sphere<<" pass ";for(int j=1;j<=8;j++)cout<<n.pass[j]<<",";cout<<"\n";
}
