// R661 actual E-zero t8 single-long rank-two L16 row.
// Factorized C-side return patterns, P-side masks, then actual marked physical faces.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
const int T=8,Q=24,V=32,E=56,D=112;
const int pa[3]={0,0,1},pb[3]={1,2,2};
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}int pc(unsigned x){return __builtin_popcount(x);}
using Ch=pair<int,int>;
bool inside(Ch a,int x){return a.first<x&&x<a.second;}
bool inter(Ch a,Ch b){return inside(a,b.first)!=inside(a,b.second);}
struct Count{U P=0,C=0,Pm=0,Cm=0,words=0,wordJoin=0,join=0,local=0,full=0,connected=0,sphere=0,pass[9]={};};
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
 void rec(const array<int,T>&m,int i,const Path&P,int*rot,Count&n){
  if(i==T){n.full++;if(P.faces!=26||P.n2!=P.n6)return;n.sphere++;cout<<"SURVIVE "<<p<<" "<<word<<" "<<P.faces<<","<<P.n2<<" ";for(int y=0;y<T;y++)cout<<m[y]+8*rot[y]<<",";cout<<"\n";return;}
  int y=order[i];for(int d=0;d<2;d++){n.local++;Path Q=P;auto&H=S[y][m[y]+8*d];bool ok=true;for(int j:dd[y])if(!link(Q,j^1,H.f[j^1])){ok=false;break;}if(!ok)continue;n.pass[i+1]++;rot[y]=d;rec(m,i+1,Q,rot,n);}
 }
 void run(const array<int,T>&m,Count&n){
  int uf[V];iota(uf,uf+V,0);auto find=[&](int x){while(x!=uf[x])x=uf[x];return x;};auto v=[&](int d){return which[d]<0?baseV[d]:(int)S[which[d]][m[which[d]]].v[d];};for(int i=0;i<E;i++)uf[find(v(2*i))]=find(v(2*i+1));for(int i=1;i<V;i++)if(find(i)!=find(0))return;n.connected++;int r[T];rec(m,0,init,r,n);
 }
};

struct Pt{int a,x,b,y;};
const int ci[T]={1,1,1,2,2,3,3,3},off[T]={0,1,2,3,5,7,10,13};
vector<Pt> points(int y,int m){
 vector<pair<int,int>>V[3];for(int j=0;j<3;j++){int a=pa[j],b=pb[j];if(m>>j&1)swap(a,b);int d=j>=3-ci[y];int k=d?off[y]+j-3+ci[y]:j;V[a].push_back({2*d,k});V[b].push_back({2*d+1,k});}
 vector<Pt>ret;for(auto&v:V){auto x=v[0],y=v[1];if(x>y)swap(x,y);ret.push_back({x.first,x.second,y.first,y.second});}return ret;
}
vector<string> perms(string s){vector<string>o;sort(s.begin(),s.end());do{o.push_back(s);}while(next_permutation(s.begin(),s.end()));return o;}
string zip(const string&a,const string&b){assert(a.size()==b.size());string w;for(int j=0;j<(int)a.size();j++){w+=a[j];w+=b[j];}return w;}
vector<string> pwords(int color){
 vector<string>out;for(auto&a:perms("0011"))if(a.find('0')<a.find('1'))for(auto&b:perms("2234"))if(b.find('3')<b.find('4'))out.push_back(color?zip(b,a):zip(a,b));assert(out.size()==18);return out;
}
bool canonC(const string&w){
 if(w.find('5')>w.find('6'))return false;
 for(int a=0;a<16;a+=2)for(int d:{1,-1}){char fst=0;for(int j=0;j<16;j++){char x=w[(a+d*j+16)%16];if(x=='5'||x=='6'){if(!fst)fst=x;x=(x==fst?'5':'6');}if(x<w[j])return false;if(x>w[j])break;}}
 return true;
}
vector<string> cwords(int color){vector<string>out;for(auto&a:perms("01555666"))for(auto&b:perms("23344777")){string w=color?zip(b,a):zip(a,b);if(canonC(w))out.push_back(w);}assert(out.size()==58800);return out;}
struct PState{int word;array<int,T> masks;unsigned insideC[2]={};};
struct Pat{vector<Pt> c;vector<PState> P;};
using Mask=unsigned;
Mask interval(int a,int b){if(a>b)swap(a,b);return ((1u<<b)-1)^((1u<<(a+1))-1);}
struct CC{int n[2]={},nm=0;Mask ch[2][4]={};Ch mu[10];};
void append(CC&t,const CC&s){for(int r=0;r<2;r++)for(int i=0;i<s.n[r];i++){assert(t.n[r]<4);t.ch[r][t.n[r]++]=s.ch[r][i];}for(int i=0;i<s.nm;i++){assert(t.nm<10);t.mu[t.nm++]=s.mu[i];}}
void Cadd(CC&t,Pt v,const int*pos){int x=pos[v.x],y=pos[v.y];if(v.a==v.b){int r=v.a-2;t.ch[r][t.n[r]++]=interval(x,y);}else{assert(v.a==2&&v.b==3);t.mu[t.nm++]={x,y};}}
bool half(const CC&a,const Mask*R,const Mask*J){for(int r=0;r<2;r++)for(int i=0;i<a.n[r];i++)if(pc(a.ch[r][i]&R[r])%2||pc(a.ch[r][i]&J[r])%2!=1)return false;return true;}
bool cpass(const CC&a){
 if(!a.n[0]||!a.n[1]||a.nm%2)return false;
 // Gauss interlacement: endpoints of a chord are at the bits just outside its strict interval.
 for(int r=0;r<2;r++)for(int i=0;i<a.n[r];i++){Mask v=a.ch[r][i];assert(v);int h=0;for(int j=0;j<a.n[r];j++)if(i!=j){Mask w=a.ch[r][j];assert(w);int l=__builtin_ctz(w)-1,u=32-__builtin_clz(w);h^=((v>>l)^(v>>u))&1;}if(h)return false;
  int q=0;for(int k=0;k<a.nm;k++)q^=(v>>(r?a.mu[k].second:a.mu[k].first))&1;if(q)return false;
 }
 for(int i=0;i<a.n[0];i++)for(int j=0;j<a.n[1];j++){int h=0;for(int k=0;k<a.nm;k++){auto[x,y]=a.mu[k];h^=((a.ch[0][i]>>x)&(a.ch[1][j]>>y)&1);}if(h)return false;}return true;
}
vector<Pat> patterns(const vector<string>&PW){
 vector<Pt>L[5][8];for(int y=0;y<5;y++)for(int m=0;m<8;m++)L[y][m]=points(y,m);
 map<string,Pat> out;
 for(int z=0;z<(1<<15);z++){
  array<int,T> m{};vector<Pt> pp,cc;int cnt[4][4]={};
  for(int y=0;y<5;y++){m[y]=(z>>(3*y))&7;for(auto a:L[y][m[y]]){cnt[a.a][a.b]++;if(a.a<2){a.x+=4*y;if(a.b<2)a.y+=4*y;pp.push_back(a);}if(a.b>=2){if(a.a<2)a.x=-1;cc.push_back(a);}}}
  if(cnt[0][0]!=1||cnt[1][1]||cnt[0][1]!=2||cnt[0][2]!=2||cnt[0][3]!=2||!((cnt[1][2]==2&&cnt[1][3]==4)||(cnt[1][2]==4&&cnt[1][3]==2))||cnt[2][2]+cnt[3][3]!=1||cnt[2][3]!=1)continue;
  sort(cc.begin(),cc.end(),[](auto a,auto b){return tie(a.a,a.x,a.b,a.y)<tie(b.a,b.x,b.b,b.y);});string key;for(auto a:cc){key+=char(a.a+1);key+=char(a.x+2);key+=char(a.b+1);key+=char(a.y+2);}
  for(int w=0;w<(int)PW.size();w++){int pos[20]={};int k[T]={};for(int j=0;j<8;j++){int y=PW[w][j]-'0';pos[4*y+k[y]++]=j;}
   Mask R=0;for(auto a:pp)if(a.a==0&&a.b==0)R=interval(pos[a.x],pos[a.y]);if(!R)continue;
   int h=0;unsigned ic[2]={};for(auto a:pp){if(a.a==0&&a.b==1)h^=(R>>pos[a.x])&1;if(a.a==0&&a.b>=2&&(R>>pos[a.x]&1))ic[a.b-2]|=1u<<a.y;}
   if(h!=1||pc(ic[0])%2||pc(ic[1])%2)continue;
   auto&v=out[key];v.c=cc;PState s;s.word=w;s.masks=m;s.insideC[0]=ic[0];s.insideC[1]=ic[1];v.P.push_back(s);
  }
 }
 vector<Pat>r;for(auto&[k,v]:out)r.push_back(move(v));return r;
}
int main(int argc,char**argv){
 int color=atoi(argv[1]),p=atoi(argv[2]),lo=argc>3?atoi(argv[3]):0,hi=argc>4?atoi(argv[4]):58800;
 assert(color==0||color==1);assert(p==1||p==3);assert(lo>=0&&hi<=58800&&lo<=hi);
 auto PW=pwords(color),CW=cwords(color);auto M=patterns(PW);
 U low=0;for(auto&a:M)low+=a.P.size();U cpat=0,cmode=0,joined=0,gwords=0,cp=0;Count n;
 for(int w=lo;w<hi;w++){
  auto&C=CW[w];int pos[16],nn[T]={};for(int j=0;j<16;j++){int y=C[j]-'0';pos[off[y]+nn[y]++]=j;}
  CC H[3][8];for(int y=5;y<8;y++)for(int m=0;m<8;m++)for(auto a:points(y,m))Cadd(H[y-5][m],a,pos);
  unique_ptr<G> g[18];
  for(auto&pat:M){Mask R[2]={},J[2]={};CC base;
   for(auto a:pat.c){if(a.a<2)(a.a?J:R)[a.b-2]|=1u<<pos[a.y];else Cadd(base,a,pos);}
   if(!half(base,R,J))continue;cpat++;
   int choices[3][8],z[3]={};for(int j=0;j<3;j++)for(int m=0;m<8;m++)if(half(H[j][m],R,J))choices[j][z[j]++]=m;
   for(int i=0;i<z[0];i++)for(int j=0;j<z[1];j++)for(int k=0;k<z[2];k++){
    int a=choices[0][i],b=choices[1][j],c=choices[2][k];CC h=base;append(h,H[0][a]);append(h,H[1][b]);append(h,H[2][c]);if(!cpass(h))continue;cmode++;
    Mask virt[2][4]={};for(int r=0;r<2;r++)for(int t=0;t<h.n[r];t++)for(int e=0;e<7;e++)if(h.ch[r][t]>>pos[e]&1)virt[r][t]|=1u<<e;
    for(auto&s:pat.P){bool ok=true;for(int r=0;r<2;r++)for(int t=0;t<h.n[r];t++)if(pc(virt[r][t]&s.insideC[r])%2)ok=false;if(!ok)continue;
     joined++;int x=s.word;if(!g[x]){g[x]=make_unique<G>(PW[x],C,p);gwords++;}auto m=s.masks;m[5]=a;m[6]=b;m[7]=c;g[x]->run(m,n);
    }
   }
  }
 }
 cout<<"TOTAL "<<color<<" "<<p<<" "<<lo<<" "<<hi<<" P "<<PW.size()<<" C "<<CW.size()<<" patterns "<<M.size()<<" Plow "<<low<<" words "<<U(PW.size())*(hi-lo)<<" cpat "<<cpat<<" Cmode "<<cmode<<" joins "<<joined<<" wordJoin "<<gwords<<" physicalconn "<<n.connected<<" local "<<n.local<<" full "<<n.full<<" sphere "<<n.sphere<<" pass ";for(int j=1;j<=8;j++)cout<<n.pass[j]<<",";cout<<"\n";
}
