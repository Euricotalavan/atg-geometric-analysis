// R658 independent fullrank positive-closed actual ribbon replay.
// Independent choose-position word generator and direct closed-name transforms,
// first-ordered sheet names, direct partial orbit scans, no partial Gauss pruning.
#include <bits/stdc++.h>
using namespace std; using U=uint64_t;
const int D=88,V=26,T=6,Q=18,E=44;
int pop(unsigned n){return __builtin_popcount(n);}
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
struct Shape{int id,p,P,E,off;vector<int>C;};
vector<string> colorWords(){
 vector<string> r;for(unsigned a=0;a<512;a++)if(pop(a)==3&&(a&1)){unsigned left=511^a;int first=__builtin_ctz(left);for(unsigned b=left;b;b=(b-1)&left)if(pop(b)==3&&(b>>first&1)){string s(9,'2');for(unsigned x=a;x;x&=x-1)s[__builtin_ctz(x)]='0';for(unsigned x=b;x;x&=x-1)s[__builtin_ctz(x)]='1';r.push_back(s);}}
 assert(r.size()==280);return r;
}
int rank6(int*m,int N){int b[6]={},r=0;for(int x:{m[0],m[1],m[2],m[3],m[4],m[5]}){for(int i=N-1;i>=0;i--)if(x>>i&1){if(b[i])x^=b[i];else{b[i]=x;r++;break;}}}return r;}
bool conn(const vector<int>&s){int uf[6];iota(uf,uf+6,0);auto find=[&](int x){while(x!=uf[x])x=uf[x];return x;};for(int x:s){int a=__builtin_ctz(x);for(unsigned m=x;m;m&=m-1)uf[find(__builtin_ctz(m))]=find(a);}for(int i=1;i<6;i++)if(find(i)!=find(0))return false;return true;}
string renameWord(const string&w){int names[6],next[2]={0,3};fill(names,names+6,-1);string s;for(char c:w){int a=c-'0';if(names[a]<0)names[a]=next[a/3]++;s+=char('0'+names[a]);}return s;}
vector<string> transformed(string s){vector<string> r;int n=s.size();for(int i=0;i<n;i+=2){string a,b;for(int j=0;j<n;j++){a+=s[(i+j)%n];b+=s[(i-j+n)%n];}r.push_back(a);r.push_back(b);}sort(r.begin(),r.end());r.erase(unique(r.begin(),r.end()),r.end());return r;}
bool canonical(const string&w,const Shape&s){
 int k=s.P+s.E;string pre=w.substr(0,k);auto a=transformed(w.substr(k,s.C[0]));if(s.C.size()==1){for(auto&x:a)if(renameWord(pre+x)<w)return false;return true;}
 auto b=transformed(w.substr(k+s.C[0],s.C[1]));for(auto&x:a)for(auto&y:b){if(renameWord(pre+x+y)<w)return false;if(s.C[0]==s.C[1]&&renameWord(pre+y+x)<w)return false;}return true;
}
struct Count{U raw=0,pack=0,par=0,conn=0,rank=0,canon=0,test=0,modes=0,local=0,full=0,primitive=0,sphere=0,connected=0,tryN[7]={},passN[7]={};};
struct Chart{
 Shape s;string word;vector<int>length,start;int N,R,p,targetRank=0,eta=0,xb=0;array<int,3> mode{};
 int at[D],vert[D],weight[D],rim[D],outer[D],J[D],tb[D],base[D],in[Q][2],out[Q][2],end[8],segment[E],dr[D],forward[D],comp[Q];
 vector<int>rail[T],arrive[T],adj[T][T],starts[64];int deg[T][T]={};
 int closed[5],ncl=0,pbit[8][8],np=0;
 struct Loc{int8_t f[D],v[D],B[4],ch1[8],ch2[8],other[8],sign[8];uint16_t par;};Loc S[T][16];
 uint16_t trans[D][D]={},compat[T][T][16];int cur[T],F[D],order[T];
 struct Cap{int mask,a,b;array<uint16_t,16> rel{};};vector<Cap>C;int capBest[64]={};
 struct C2{int c,a,b;vector<uint8_t>opt[16][16];};vector<C2> Ctwo;
 Chart(Shape shape,string w):s(move(shape)),word(move(w)),N(2+s.C.size()),R(2*N),p(s.p){
  length={s.P,s.E};start={0,s.P};int q=s.P+s.E;for(int x:s.C){length.push_back(x);start.push_back(q);q+=x;}assert(q==18&&N==3);
  fill(at,at+D,-3);fill(vert,vert+D,-1);fill(base,base+D,-1);fill(end,end+8,-1);fill(rim,rim+D,0);fill(outer,outer+D,0);fill(J,J+D,0);fill(tb,tb+D,0);fill(dr,dr+D,-1);fill(forward,forward+D,-1);
  for(int i=0;i<8;i++)for(int j=0;j<8;j++)pbit[i][j]=-1;closed[ncl++]=0;for(int r=4;r<R;r++)closed[ncl++]=r;for(int i=0;i<ncl;i++)for(int j=i+1;j<ncl;j++)pbit[closed[i]][closed[j]]=pbit[closed[j]][closed[i]]=np++;
  auto marker=[&](int d,int v){at[d]=-1;vert[d]=v;weight[d]=J[d]=(v>=22);end[v-18]=d;};
  auto visit=[&](int k,int r,int c,int a,int b){in[k][r]=a;out[k][r]=b;at[a]=at[b]=word[k]-'0';weight[a]=weight[b]=1;tb[a]=tb[b]=1<<at[a];dr[a]=dr[b]=2*c+r;forward[a]=0;forward[b]=1;};
  for(int c=0;c<N;c++)for(int i=0;i<length[c];i++){int k=start[c]+i;comp[k]=c;rail[word[k]-'0'].push_back(k);}
  vector<int>rem;for(int j=1;j<4;j++)if(j!=p)rem.push_back(j);
  int off=0,seg=0;for(int c=0;c<N;c++){
   int n=length[c],k=start[c],m=n+(c<2);
   for(int r=0;r<2;r++){int a=off+r*m;for(int j=0;j<m;j++)segment[a+j]=seg+j;
    if(c<2){int v0=c?(r?22+rem[0]:18+rem[0]):(r?22:18),v1=c?(r?18+rem[1]:22+rem[1]):(r?22+p:18+p);
     marker(2*a,v0);marker(2*(a+n)+1,v1);for(int j=0;j<n;j++)visit(k+j,r,c,2*(a+j)+1,2*(a+j+1));
    }else for(int j=0;j<n;j++)visit(k+j,r,c,2*(a+(j+n-1)%n)+1,2*(a+j));
   }off+=2*m;seg+=m;
  }assert(off==40&&seg==20);
  for(int j=0;j<4;j++){int d=80+2*j;at[d]=at[d+1]=-1;vert[d]=18+j;vert[d+1]=18+(j+1)%4;weight[d]=weight[d+1]=0;outer[d]=1;rim[d+1]=1<<j;segment[40+j]=-1;}
  for(int j=0;j<4;j++){int f=80+2*j,b=80+2*((j+3)%4)+1,e=end[j],q=end[j+4];assert(e>=0&&q>=0);base[f^1]=e;base[e^1]=b;base[b^1]=f;base[q^1]=q;}
  for(int d=0;d<D;d++){assert(at[d]>=-1);if(at[d^1]>=0)arrive[at[d^1]].push_back(d);if(at[d]>=0&&at[d^1]>=0){int a=at[d^1],b=at[d];assert(a!=b);adj[a][b].push_back(d);deg[a][b]++;}}
  for(int y=0;y<T;y++){assert(rail[y].size()==3);for(int z=0;z<16;z++){
   auto&h=S[y][z];int A[3]={0,0,1},B[3]={1,2,2};if(z&1){swap(A[1],A[2]);swap(B[1],B[2]);}if(z&2)swap(A[1],B[1]);if(z&4)swap(A[2],B[2]);
   struct Ray{int o,i,n,sg,role,q;};vector<Ray>r[3];fill(h.B,h.B+4,0);fill(h.ch1,h.ch1+8,-1);fill(h.ch2,h.ch2+8,-1);fill(h.other,h.other+8,-1);fill(h.sign,h.sign+8,0);h.par=0;
   for(int j=0;j<3;j++){int q=rail[y][j],a=A[j],b=B[j],n=3-a-b,c=comp[q],f=sg(a,b)*(c?1:-1);h.B[c]+=sg(a,b);r[a].push_back({out[q][0],in[q][0],n,f,2*c,q});r[b].push_back({out[q][1],in[q][1],n,f,2*c+1,q});}
   for(int v=0;v<3;v++){assert(r[v].size()==2);auto a=r[v][0],b=r[v][1];if(a.role==b.role){h.ch1[a.role]=min(a.q,b.q);h.ch2[a.role]=max(a.q,b.q);}else if(pbit[a.role][b.role]>=0)h.par^=1<<pbit[a.role][b.role];
    int d=sg(a.n,b.n)*a.sg*b.sg*(z&8?-1:1);array<int,4>RR=d>0?array<int,4>{a.o,b.o,a.i,b.i}:array<int,4>{a.o,b.i,a.i,b.o};
    for(int j=0;j<4;j++){h.v[RR[j]]=3*y+v;h.f[RR[j]^1]=RR[(j+1)%4];trans[RR[j]^1][RR[(j+1)%4]]|=1<<z;}
   }
   // Independently read C2 oriented tangent intersection from next actual
   // outgoing ray after its own outgoing ray in the known true rotation.
   for(int q:rail[y]){int c=comp[q];if(c>=2&&length[c]==2)for(int k=0;k<2;k++){int d=out[q][k],e=h.f[d^1],r=2*c+k;assert(dr[e]>=0&&dr[e]!=r&&forward[e]>=0);h.other[r]=dr[e];h.sign[r]=forward[e]?1:-1;}}
  }}
  for(int c=2;c<N;c++)if(length[c]==2){C2 m;m.c=c;m.a=word[start[c]]-'0';m.b=word[start[c]+1]-'0';assert(m.a!=m.b);for(int x=0;x<16;x++)for(int y=0;y<16;y++){auto A=wind(S[m.a][x],S[m.b][y],2*c),B=wind(S[m.a][x],S[m.b][y],2*c+1);auto&r=m.opt[x][y];for(auto[u,v]:A)for(auto[z,t]:B)if(v==t&&nest(u,z))r.push_back(u+16*z);sort(r.begin(),r.end());r.erase(unique(r.begin(),r.end()),r.end());}Ctwo.push_back(move(m));}
  for(int a=0;a<T;a++)for(int b=0;b<T;b++)for(int x=0;x<16;x++)compat[a][b][x]=65535;
  for(int a=0;a<T;a++)for(int b=a+1;b<T;b++){
   for(int x=0;x<16;x++){unsigned ok=65535;for(int d:adj[a][b]){int e=S[a][x].f[d];if(at[e^1]==b){unsigned m=trans[e][d];if(m)assert((d>>1)!=(e>>1)&&segment[d>>1]!=segment[e>>1]);ok&=~m;}}
    for(auto&z:Ctwo)if((z.a==a&&z.b==b)||(z.a==b&&z.b==a))for(int y=0;y<16;y++)if((z.a==a?z.opt[x][y]:z.opt[y][x]).empty())ok&=~(1u<<y);compat[a][b][x]=ok;}
   for(int y=0;y<16;y++){unsigned m=0;for(int x=0;x<16;x++)if(compat[a][b][x]>>y&1)m|=1<<x;compat[b][a][y]=m;}
  }
  for(int j=0;j<4;j++){int d=81+2*j,u=base[d],v=end[(j+1)%4]^1,a=at[u^1],b=at[v];assert(base[v]==d);if(a==b)continue;Cap c;c.mask=1<<j;c.a=a;c.b=b;bool ok=false;for(int x=0;x<16;x++){int q=S[a][x].f[u];if(at[q^1]==b)c.rel[x]=trans[q][v];ok|=(c.rel[x]!=0);}if(ok)C.push_back(c);}
  for(int j=0;j<2;j++){int d=81+2*j,e=81+2*(j+2),u=base[d],v=base[e],r=end[(j+3)%4]^1,s=end[(j+1)%4]^1,a=at[u^1],b=at[v^1];assert(base[r]==e&&base[s]==d);if(a==b||at[r]!=a||at[s]!=b)continue;unsigned A=trans[u][r],B=trans[v][s];if(A&&B){Cap c;c.mask=(1<<j)|(1<<(j+2));c.a=a;c.b=b;for(int x=0;x<16;x++)if(A>>x&1)c.rel[x]=B;C.push_back(c);}}
  for(int m=0;m<(1<<(int)C.size());m++)for(int t=m;;t=(t-1)&m){int u=0,n=0;bool ok=true;for(int j=0;j<(int)C.size();j++)if(t>>j&1){if(u&C[j].mask)ok=false;u|=C[j].mask;n++;}if(ok)capBest[m]=max(capBest[m],n);if(!t)break;}
  for(int m=0;m<64;m++)for(int d=0;d<D;d++)if(at[d]>=0&&!(m>>at[d]&1))starts[m].push_back(d);
 }
 static bool nest(int a,int b){return (a&b)==a||(a&b)==b;}
 static bool lam(int a,int b){return !(a&b)||nest(a,b);}
 static bool lmatch(int a,int b){return lam(a&15,b&15)&&lam(a&15,b>>4)&&lam(a>>4,b&15)&&lam(a>>4,b>>4);}
 vector<pair<int,int>>wind(const Loc&a,const Loc&b,int r)const{
  int I[8]={},num[8]={};int x=a.other[r],y=b.other[r];assert(x>=0&&y>=0);I[x]+=a.sign[r];I[y]+=b.sign[r];num[x]++;num[y]++;vector<pair<int,int>>w;if(I[0])return w;for(int v=4;v<R;v++)if(I[v])return w;
  for(int m=1;m<16;m++)if(pop(m)==2||pop(m)==4)for(int d:{-1,1}){int e0=m>>2&1,e1=m>>3&1,p0=m&1,p1=m>>1&1;int z[4]={0,d*(p1-p0),d*e0,-d*e1};if(!equal(z,z+4,I))continue;if(e0+e1){if(num[2]!=e0||num[3]!=e1||num[1]!=(p0!=p1)||num[0])continue;}else if(*max_element(num,num+R)!=2)continue;w.emplace_back(m,d*(p1-p0+e0+e1));}return w;
 }
 bool laminar()const{if(Ctwo.size()<2)return true;auto&a=Ctwo[0];auto&b=Ctwo[1];if(cur[a.a]<0||cur[a.b]<0||cur[b.a]<0||cur[b.b]<0)return true;for(int x:a.opt[cur[a.a]][cur[a.b]])for(int y:b.opt[cur[b.a]][cur[b.b]])if(lmatch(x,y))return true;return false;}
 int cap(const unsigned*dom)const{int m=0;for(int j=0;j<(int)C.size();j++){auto&c=C[j];for(unsigned x=dom[c.a];x;x&=x-1)if(c.rel[__builtin_ctz(x)]&dom[c.b]){m|=1<<j;break;}}return capBest[m];}
 bool parity(const unsigned*dom)const{
  // Independently check each closed-member mutual parity bit, retaining
  // if any unassigned target domain contains both values.
  for(int k=0;k<np;k++){int s=0;bool free=false;for(int a=0;a<T;a++){if(cur[a]>=0)s^=(S[a][cur[a]].par>>k)&1;else{int old=-1;for(unsigned b=dom[a];b;b&=b-1){int x=(S[a][__builtin_ctz(b)].par>>k)&1;if(old<0)old=x;else if(old!=x){free=true;break;}}if(free)break;s^=old;}}if(!free&&s)return false;}return true;
 }
 bool bounds(int mask,int U,int&f,int&n2,int&ex)const{
  bool seen[D]={};f=n2=ex=0;
  for(int d:starts[mask]){int w=0,j=d;do{assert(!seen[j]);seen[j]=true;w+=weight[j];if(ex+max(0,w-4)>2*U)return false;j=F[j];}while(j>=0);ex+=max(0,w-4);}
  for(int d=0;d<D;d++)if(!seen[d]){int j=d,w=0,l=0,r=0,y=0,b=0,o=0;do{assert(j>=0&&!seen[j]);seen[j]=true;w+=weight[j];l++;r|=rim[j];y|=tb[j];b|=J[j];o|=outer[j];j=F[j];}while(j!=d);
   ex+=max(0,w-4);if(ex>2*U||++f>20)return false;if(o){if(w||l!=4||r||b)return false;continue;}if(w<2||w%2)return false;if(w==2){if(b||pop(y)!=2||!((pop(r)==1&&l==4)||((r==5||r==10)&&l==6)))return false;if(++n2>U)return false;}}
  return true;
 }
 bool gauss()const{for(int i=0;i<ncl;i++){int r=closed[i];for(int a=0;a<T;a++){auto&A=S[a][cur[a]];if(A.ch1[r]<0)continue;int n=0;for(int b=0;b<T;b++)if(b!=a){auto&B=S[b][cur[b]];if(B.ch1[r]>=0)n+=((A.ch1[r]<B.ch1[r]&&B.ch1[r]<A.ch2[r])!=(A.ch1[r]<B.ch2[r]&&B.ch2[r]<A.ch2[r]));}if(n%2)return false;}}return true;}
 bool primitive()const{int g=0;if(targetRank==1){for(int y=0;y<T;y++)for(int r=0;r<3;r++)g=gcd(g,abs((int)S[y][cur[y]].B[r]));return g==1;}assert(targetRank==2);for(int a=0;a<T;a++)for(int b=a+1;b<T;b++)for(int u=0;u<3;u++)for(int v=u+1;v<3;v++){auto&A=S[a][cur[a]];auto&B=S[b][cur[b]];g=gcd(g,abs(A.B[u]*B.B[v]-A.B[v]*B.B[u]));}return g==1;}
 void finish(Count&n,int f,int caps,int ex){
  n.full++;if(!gauss()||!primitive())return;n.primitive++;if(f!=20||ex!=2*caps)return;n.sphere++;
  int uf[V];iota(uf,uf+V,0);auto find=[&](int x){while(x!=uf[x])x=uf[x];return x;};auto v=[&](int d){return at[d]<0?vert[d]:(int)S[at[d]][cur[at[d]]].v[d];};for(int e=0;e<E;e++)uf[find(v(2*e))]=find(v(2*e+1));for(int i=1;i<V;i++)if(find(i)!=find(0))return;n.connected++;cout<<"SURVIVE "<<word<<" rank "<<targetRank<<" eta "<<eta<<" xb "<<xb<<" mode "<<mode[0]<<","<<mode[1]<<","<<mode[2]<<" states ";for(int i:cur)cout<<i<<",";cout<<" caps "<<caps<<"\n";
 }
 void runRec(int k,int mask,const unsigned*dom,Count&n){
  int y=order[k];for(unsigned z=dom[y];z;z&=z-1){int x=__builtin_ctz(z);n.local++;n.tryN[k+1]++;unsigned nd[T];copy(dom,dom+T,nd);nd[y]=1<<x;cur[y]=x;bool ok=true;for(int i=k+1;i<T;i++){int a=order[i];nd[a]&=compat[y][a][x];if(!nd[a])ok=false;}
   if(ok&&parity(nd)&&laminar()){for(int d:arrive[y])F[d]=S[y][x].f[d];int u=cap(nd),f,c,e;if(bounds(mask|(1<<y),u,f,c,e)){n.passN[k+1]++;if(k==5)finish(n,f,c,e);else runRec(k+1,mask|(1<<y),nd,n);}for(int d:arrive[y])F[d]=-1;}cur[y]=-1;
  }
 }
 bool color(int y,int z,int e,int x)const{int c[3]={-1,-1,-1};for(int q:rail[y]){int d=comp[q],j=q-start[d];for(int r=0;r<2;r++){int v=S[y][z].v[out[q][r]]%3,b=(x>>d&1)^(j&1)^((e>>d&1)*r);if(c[v]>=0&&c[v]!=b)return false;c[v]=b;}}return true;}
 void solve(Count&n,array<int,3> m,int eta0,int x0){targetRank=2;mode=m;eta=eta0;xb=x0;unsigned dom[T]={};for(int y=0;y<T;y++)for(int z=0;z<16;z++){auto&h=S[y][z];bool ok=(m[0]*h.B[0]+m[1]*h.B[1]+m[2]*h.B[2]==0);if(ok&&color(y,z,eta,xb))dom[y]|=1<<z;}for(int i=0;i<T;i++)if(!dom[i])return;n.modes++;int mask=0;for(int i=0;i<T;i++){int best=-1,s=-999999;for(int y=0;y<T;y++)if(!(mask>>y&1)){int a=0,b=0;for(int z=0;z<T;z++){b+=deg[y][z];if(mask>>z&1)a+=deg[y][z];}int u=-10000*pop(dom[y])+100*a+b;if(u>s){s=u;best=y;}}order[i]=best;mask|=1<<best;}copy(base,base+D,F);fill(cur,cur+T,-1);runRec(0,0,dom,n);}
};
using Matrix=array<array<int,3>,6>;
struct Prof{int type,a,b,m,n,p;array<int,12>cnt{};Matrix occ{};array<int,6>color{},cat{};int l[3]={},X=0,eta=0;};
struct Mode{array<int,3> n;int x;};
vector<Prof> profiles(){
 vector<Prof>ret;
 for(int type:{1,2})for(int a=0;a<3;a++){
  vector<int>r;for(int d=0;d<3;d++)if(d!=a)r.push_back(d);
  int b=r[0],m=r[1],n=r[1],K=type==1?6:4;
  array<int,12>c{};
  vector<array<int,12>> all;
  function<void(int,int)> emit=[&](int k,int lo){if(k==6){all.push_back(c);return;}for(int j=lo;j<2*K;j++){c[j]++;emit(k+1,j);c[j]--;}};emit(0,0);sort(all.begin(),all.end());
  auto rec=[&](const array<int,12>&c){Prof f;f.type=type;f.a=a;f.b=b;f.m=m;f.n=n;f.cnt=c;
   if(type==1){f.m=a;f.a=r[0];f.b=r[1];}
   else{f.m=r[0];f.n=r[1];}
   int A=f.a,B=f.b,M=f.m,N=f.n;
   if(type==1){int tot[6]={};for(int i=0;i<2*K;i++)tot[i%K]+=c[i];if(tot[0]+tot[1]+tot[2]==0||tot[3]+tot[4]+tot[5]==0)return;if((tot[2]+tot[5])==0||(tot[2]+tot[5])%2)return;f.eta=1<<M;}
   else{int split=c[3]+c[K+3];if(!split||split==6)return;f.eta=(1<<M)|(1<<N);}
   int k=0;int count[3][2]={};
   for(int z=0;z<2;z++)for(int u=0;u<K;u++)for(int q=0;q<c[z*K+u];q++){
    f.color[k]=z;f.cat[k]=u;auto&v=f.occ[k++];
    if(type==1){if(u==0)v[A]=3;if(u==1)v[A]=1,v[B]=2;if(u==2)v[A]=1,v[M]=2;if(u==3)v[B]=3;if(u==4)v[B]=1,v[A]=2;if(u==5)v[B]=1,v[M]=2;}
    else{if(u==0)v[A]=3;if(u==1)v[A]=1,v[M]=2;if(u==2)v[A]=1,v[N]=2;if(u==3)v[A]=v[M]=v[N]=1;}
    for(int d=0;d<3;d++)count[d][z]+=v[d],f.l[d]+=v[d];
   }
   assert(k==6);for(int d=0;d<3;d++)if(!f.l[d])return;if(f.l[2]%2||f.l[0]%2!=f.l[1]%2)return;
   if(count[A][0]!=(f.l[A]+1)/2||count[A][1]!=f.l[A]/2)return;
   if(type==1){if(abs(count[B][0]-count[B][1])>1)return;}
   for(int x=0;x<2;x++){
    if(type==2&&x)continue;
    if(type==1&&(count[B][x]!=(f.l[B]+1)/2||count[B][1-x]!=f.l[B]/2))continue;
    f.X=x<<B;if(type==2)f.X=0;
    for(int p=1;p<=3;p++)if((p==2)==(f.l[0]%2!=0)){f.p=p;ret.push_back(f);}
   }
  };for(auto&c:all)rec(c);
 }
 return ret;
}
vector<string> perms(string s,const vector<int>&canonical,const Prof&f){
 int count[6]={},last[6];fill(last,last+6,-1);for(char x:s)count[x-'0']++;
 string w(s.size(),'?');vector<string>out;
 function<void(int,unsigned)> rec=[&](int y,unsigned left){
  if(y==6){assert(!left);out.push_back(w);return;}
  if(!count[y]){rec(y+1,left);return;}
  int earlier=-1;if(find(canonical.begin(),canonical.end(),y)!=canonical.end())for(int v:canonical)if(v<y&&f.cat[v]==f.cat[y]&&f.color[v]==f.color[y])earlier=max(earlier,v);
  for(unsigned mask=left;mask;mask=(mask-1)&left)if(pop(mask)==count[y]&&(earlier<0||__builtin_ctz(mask)>last[earlier])){
   last[y]=__builtin_ctz(mask);for(unsigned m=mask;m;m&=m-1)w[__builtin_ctz(m)]=char('0'+y);rec(y+1,left^mask);
  }
 };rec(0,(1<<s.size())-1);return out;
}
struct Lists{vector<string> h[2];int s=0;};
vector<Lists> lists(const Prof&f,int d){
 vector<int>can;for(int y=0;y<6;y++)if(f.occ[y][d]&&(d==f.a||(f.type==1&&d==f.b&&!f.occ[y][f.a])))can.push_back(y);
 vector<Lists>ret;bool mixed=f.eta>>d&1;
 for(int mask=0;mask<64;mask++){
  string u[2];bool ok=true;for(int y=0;y<6;y++){
   int n=f.occ[y][d],z=mask>>y&1;if(!n){if(z)ok=false;continue;}
   if(!mixed&&z!=(f.color[y]^((f.X>>d)&1)))ok=false;
   u[z]+=string(n,char('0'+y));
  }
  if(!ok||u[0].size()!=(f.l[d]+1)/2||u[1].size()!=f.l[d]/2)continue;
  Lists x;for(int z=0;z<2;z++)x.h[z]=perms(u[z],mixed?vector<int>{}:can,f);x.s=mask;ret.push_back(move(x));
 }
 return ret;
}
string interleave(const string&a,const string&b){string r;for(int i=0;i<(int)a.size();i++){r+=a[i];if(i<(int)b.size())r+=b[i];}return r;}
bool canClosed(const string&s){string best=s;for(string w:{s,string(s.rbegin(),s.rend())})for(int k=0;k<(int)w.size();k++){best=min(best,w);rotate(w.begin(),w.begin()+1,w.end());}return s==best;}
unsigned modeTable[216];
vector<Mode> modes(const Prof&f){
 vector<Mode>ret;int M=f.m,N=f.n;
 for(int x=0;x<8;x++)if((x&~f.eta)==f.X){array<int,3>v{};v[M]=1;
  if(f.type==1)ret.push_back({v,x});
  else{v[N]=1;ret.push_back({v,x});v[N]=-1;ret.push_back({v,x});}
 }
 return ret;
}

unsigned localModes(const array<int,3>&q,const vector<Mode>&M,int eta){
 unsigned good=0;
 for(int z=0;z<8;z++){
  int a[3]={0,0,1},b[3]={1,2,2};if(z&1){swap(a[1],a[2]);swap(b[1],b[2]);}if(z&2)swap(a[1],b[1]);if(z&4)swap(a[2],b[2]);
  for(int i=0;i<(int)M.size();i++){auto&h=M[i];int v[3]={-1,-1,-1},signedTotal=0;bool valid=true;
   for(int k=0;k<3;k++){int c=q[k]/2,j=q[k]%2,base=(h.x>>c&1)^j;signedTotal+=h.n[c]*sg(a[k],b[k]);int e=base^((eta>>c)&1);
    if((v[a[k]]>=0&&v[a[k]]!=base)||(v[b[k]]>=0&&v[b[k]]!=e))valid=false;v[a[k]]=base;v[b[k]]=e;
   }
   if(valid&&!signedTotal)good|=1<<i;
  }
 }
 return good;
}
void setupModes(const vector<Mode>&M,int eta){
 for(int a=0;a<6;a++)for(int b=0;b<6;b++)for(int c=0;c<6;c++)modeTable[36*a+6*b+c]=localModes({a,b,c},M,eta);
}
unsigned allocModes(const Prof&f,const array<int,3>&s,const vector<Mode>&M){
 unsigned k=(1<<M.size())-1;for(int y=0;y<6;y++){int a[3],n=0;for(int d=0;d<3;d++)for(int i=0;i<f.occ[y][d];i++)a[n++]=2*d+(s[d]>>y&1);assert(n==3);k&=modeTable[a[0]*36+a[1]*6+a[2]];}return k;
}
void solveWord(const array<string,3>&W,const Prof&f,const vector<Mode>&M,unsigned mask,Count&n,U&canon,U&potential){
 n.test++;if(f.eta&4){if(!canClosed(W[2]))return;}canon++;
 if(!mask)return;potential++;Shape s;s.p=f.p;s.P=f.l[0];s.E=f.l[1];s.off=0;s.C={f.l[2]};
 vector<int>L={f.l[0],f.l[1],f.l[2]},st={0,f.l[0],f.l[0]+f.l[1]};string w=W[0]+W[1]+W[2];Chart g(s,w);for(unsigned k=mask;k;k&=k-1){auto&z=M[__builtin_ctz(k)];g.solve(n,z.n,f.eta,z.x);}
}
int main(int argc,char**argv){
 auto F=profiles();if(argc==2&&string(argv[1])=="list"){for(int i=0;i<(int)F.size();i++){auto&f=F[i];cout<<i<<" "<<f.type<<" "<<f.a<<","<<f.b<<","<<f.m<<","<<f.n<<" p "<<f.p<<" l "<<f.l[0]<<","<<f.l[1]<<","<<f.l[2]<<" X "<<f.X<<" counts ";for(int q:f.cnt)cout<<q;cout<<"\n";}return 0;}
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):lo+1;assert(lo>=0&&hi<=(int)F.size());
 for(int i=lo;i<hi;i++){auto&f=F[i];Count n;U canon=0,potential=0;
  auto M=modes(f);setupModes(M,f.eta);auto P=lists(f,0),E=lists(f,1),C=lists(f,2);
  for(auto&a:P)for(auto&b:E)for(auto&c:C){unsigned mask=allocModes(f,{a.s,b.s,c.s},M);
   for(auto&u:a.h[0])for(auto&v:a.h[1]){string p=interleave(u,v);for(auto&x:b.h[0])for(auto&y:b.h[1]){string e=interleave(x,y);for(auto&z:c.h[0])for(auto&t:c.h[1])solveWord({p,e,interleave(z,t)},f,M,mask,n,canon,potential);}}
  }
  cout<<"TOTAL "<<i<<" "<<f.type<<" "<<f.a<<","<<f.b<<","<<f.m<<","<<f.n<<" p "<<f.p<<" l "<<f.l[0]<<","<<f.l[1]<<","<<f.l[2]<<" X "<<f.X<<" counts ";for(int q:f.cnt)cout<<q;cout<<" words "<<n.test<<" canon "<<canon<<" potential "<<potential<<" modes "<<n.modes<<" local "<<n.local<<" full "<<n.full<<" primitive "<<n.primitive<<" sphere "<<n.sphere<<" actualconn "<<n.connected<<" partial ";for(int x=1;x<=6;x++)cout<<n.passN[x]<<"/"<<n.tryN[x]<<",";cout<<"\n";cout.flush();
 }
}

