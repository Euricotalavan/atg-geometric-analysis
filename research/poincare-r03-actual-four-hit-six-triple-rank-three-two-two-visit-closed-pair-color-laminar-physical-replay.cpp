// R658 exact width4,t6, rank3 and exactly two positive C2 components, no other positive closed visits.
// Actual C2 local CCW winding/laminar masks, same-role true parameters, weighted root excess.
#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
const int Q=18,T=6,V=26,E=44,D=88,ALL=65535;
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
int bit(unsigned u){return __builtin_ctz(u);}
struct Crossing {signed char r[2],s[2];};
vector<unsigned char> opt[4][4][16][16]; // two genuine C roles' tip subsets encoded 4+4 bits
bool nested(int a,int b){return (a&b)==a || (a&b)==b;}
bool laminar(int a,int b){return !(a&b)||nested(a,b);}
bool compatibleCode(int a,int b){return laminar(a&15,b&15)&&laminar(a&15,b>>4)&&laminar(a>>4,b&15)&&laminar(a>>4,b>>4);}
void pairs(int st,int* a,int*b){
 a[0]=0;b[0]=1;a[1]=0;b[1]=2;a[2]=1;b[2]=2;
 if(st&1){swap(a[1],a[2]);swap(b[1],b[2]);}
 if(st&2)swap(a[1],b[1]);if(st&4)swap(a[2],b[2]);
}
Crossing crosses(int typ,int st){
 int a[3],b[3];pairs(st,a,b);Crossing z{};
 for(int v=0;v<2;v++){
  int k=(a[1]==v||b[1]==v)?1:2,c=(typ>>(k-1))&1,h=3-a[k]-b[k];
  z.r[v]=2*c+(a[k]==v?0:1);z.s[v]=sg(2,h)*(c?1:-1)*sg(a[k],b[k])*(st&8?-1:1);
 }
 return z;
}
vector<pair<int,int>> wind(Crossing x,Crossing y,int v){
 int s[4]={},n[4]={};s[x.r[v]]+=x.s[v];s[y.r[v]]+=y.s[v];n[x.r[v]]++;n[y.r[v]]++;
 vector<pair<int,int>> out;
 for(int m:{3,5,6,9,10,12,15})for(int d:{-1,1}){
  int p0=m&1,p1=(m>>1)&1,e0=(m>>2)&1,e1=(m>>3)&1;
  if(s[0]||s[1]!=d*(p1-p0)||s[2]!=d*e0||s[3]!=-d*e1)continue;
  if(e0+e1){if(n[2]!=e0||n[3]!=e1||n[1]!=(p0!=p1)||n[0])continue;}
  else if(*max_element(n,n+4)!=2)continue;
  out.emplace_back(m,d*(e0+e1+p1-p0));
 }
 return out;
}
void setup(){
 for(int t=0;t<4;t++)for(int u=0;u<4;u++)for(int x=0;x<16;x++)for(int y=0;y<16;y++){
   auto a=crosses(t,x),b=crosses(u,y);
   auto w0=wind(a,b,0),w1=wind(a,b,1);auto&o=opt[t][u][x][y];
   for(auto [m,s]:w0)for(auto[n,r]:w1)if(s==r&&nested(m,n))o.push_back(m+16*n);
   sort(o.begin(),o.end());o.erase(unique(o.begin(),o.end()),o.end());
 }
}

using Mask=uint16_t;
constexpr Mask ALLM=65535;
struct Count{U words=0,rankshape=0,opt=0,graph=0,full=0,sphere=0,conn=0,primfail=0,capfail=0,lamfail=0,empty=0;U att[7]={},ps[7]={};};
using Word=array<int,14>;
struct Local{int B[2];int c;};
struct Shape {
 Word w; int L,p;int vis[T][3],g[Q],tp[T],cnt[T]={},idx[Q],d[2],A,M;
 signed char br[T][16][2]; // signed lower P,E local column
 Shape(Word w0,int l,int pp):w(w0),L(l),p(pp){
  for(int y=0;y<4;y++){vis[y][0]=14+y;g[14+y]=2+y/2;idx[14+y]=y&1;cnt[y]=1;}
  for(int i=0;i<14;i++){int y=w[i];vis[y][cnt[y]++]=i;g[i]=i>=L;idx[i]=i-(i>=L?L:0);}
  for(int y=0;y<6;y++){assert(cnt[y]==3);tp[y]=g[vis[y][1]]+2*g[vis[y][2]];
   for(int k=0;k<8;k++){
    int ai[3],bi[3];pairs(k,ai,bi);int x[2]={};
    for(int j=(y<4);j<3;j++)x[g[vis[y][j]]]+=sg(ai[j],bi[j]);
    for(int t=0;t<2;t++)br[y][k][t]=br[y][k+8][t]=x[t];
   }
  }
  int count[2]={};for(int t=0;t<3;t++)count[g[vis[4][t]]]++;
  A=count[1]&1;M=A^1;d[0]=(tp[0]==1||tp[0]==2);d[1]=(tp[2]==1||tp[2]==2);
 }
 // Return initial role-0 color of the real C2 member, 0 or 1, or -1 if inconsistent.
 // For unmatched targets return 0 if all real physical point colors agree.
 int color(int y,int k,int h,int e)const{
   int ai[3],bi[3];pairs(k,ai,bi);
   int c[3]={-1,-1,-1},etaM=h,etaC=y<4?h*d[y/2]:0;
   for(int t=(y<4);t<3;t++){
     int q=vis[y][t],u=g[q],a=((u?e:0)+idx[q])&1,b=a^((u==M)?etaM:0);
     if((c[ai[t]]>=0&&c[ai[t]]!=a)||(c[bi[t]]>=0&&c[bi[t]]!=b))return -1;
     c[ai[t]]=a;c[bi[t]]=b;
   }
   if(y>=4)return 0;
   assert(c[0]>=0&&c[1]>=0&&c[2]>=0);
   if((c[0]^c[1])!=etaC)return -1;
   return c[0]^(y&1);
 }
 struct Option{Mask a[6],co[4][16]={}; int h,e,rho;};
 // Use only actual color, primitive-rank-one necessities and genuine C2 masks.
 vector<Option> options()const {
  vector<Option> ret;
  for(int h=0;h<2;h++)for(int e=0;e<2;e++)if(h||!(L&1)||e)for(int rho:{0,2,-2})if(!h||rho==0){
    Option z;z.h=h;z.e=e;z.rho=rho;bool ok=true;int c[6][16];
    for(int y=0;y<6;y++){
      z.a[y]=0;
      for(int k=0;k<16;k++){
        if(k<8)c[y][k]=color(y,k,h,e);else c[y][k]=c[y][k-8];
        if(c[y][k]<0)continue;
        if(y>=4&&br[y][k][M]!=rho*br[y][k][A])continue;
        z.a[y]|=1u<<k;
      }
      if(!z.a[y]){ok=false;break;}
    }
    if(!ok)continue;
    for(int y=0;y<4;y+=2){
      Mask q=0,r=0;
      for(unsigned a=z.a[y];a;a&=a-1){int u=bit(a);
        for(unsigned b=z.a[y+1];b;b&=b-1){int v=bit(b);
          if(c[y][u]!=c[y+1][v]||opt[tp[y]][tp[y+1]][u][v].empty())continue;
          int ax=br[y][u][A]-br[y+1][v][A],mx=br[y][u][M]-br[y+1][v][M];
          if(mx!=rho*ax)continue;
          z.co[y][u]|=1u<<v;z.co[y+1][v]|=1u<<u;q|=1u<<u;r|=1u<<v;
        }
      }
      z.a[y]=q;z.a[y+1]=r;if(!q){ok=false;break;}
    }
    if(ok)ret.push_back(z);
  }
  return ret;
 }
};
struct G{
 Shape const& s; int p,L;
 int which[D],weight[D],base[D],bv[D],seg[E],bo[4],bi[4],end[8],en=0;
 int in[Q][2],out[Q][2];
 vector<int> dd[T],adj[T][T];
 struct St{int8_t f[D],v[D];}st[T][16];
 uint16_t trans[D][D]={},compat[T][T][16];
 int add(int s){assert(en<E);seg[en]=s;return 2*en++;}
 G(Shape const& s0):s(s0),p(s.p),L(s.L){
   fill(which,which+D,-2);fill(base,base+D,-1);fill(bv,bv+D,-1);fill(end,end+8,-1);
   auto fix=[&](int d,int v){which[d]=-1;weight[d]=v>=22;bv[d]=v;};
   vector<int> rem;for(int i=1;i<4;i++)if(i!=p)rem.push_back(i);
   for(int a=0;a<2;a++)for(int r=0;r<2;r++){
      int k=a?L:0,n=a?14-L:L;
      int v0=a?(r?22+rem[0]:18+rem[0]):(r?22:18);
      int v1=a?(r?18+rem[1]:22+rem[1]):(r?22+p:18+p);
      for(int j=0;j<=n;j++){
        int d=add(k+j+a);
        if(!j){fix(d,v0);end[v0-18]=d;}else{out[k+j-1][r]=d;which[d]=s.w[k+j-1];weight[d]=1;}
        if(j==n){fix(d+1,v1);end[v1-18]=d+1;}else{in[k+j][r]=d+1;which[d+1]=s.w[k+j];weight[d+1]=1;}
      }
   }
   for(int z=0;z<2;z++)for(int r=0;r<2;r++)for(int j=0;j<2;j++){
     int y=2*z+j,n=2*z+(j^1),d=add(16+y);out[14+y][r]=d;in[14+n][r]=d+1;
     which[d]=y;which[d+1]=n;weight[d]=weight[d+1]=1;
   }
   for(int k=0;k<4;k++){int d=add(-1);bo[k]=d;bi[(k+1)%4]=d+1;fix(d,18+k);fix(d+1,18+(k+1)%4);}
   assert(en==E);
   for(int i=0;i<4;i++){base[bo[i]^1]=end[i];base[end[i]^1]=bi[i];base[bi[i]^1]=bo[i];base[end[i+4]^1]=end[i+4];}
   for(int d=0;d<D;d++){assert(which[d]>=-1);if(which[d]>=0)dd[which[d]].push_back(d);}
   for(int d=0;d<D;d++)if(which[d]>=0&&which[d^1]>=0){assert(which[d]!=which[d^1]);adj[which[d^1]][which[d]].push_back(d);}
   for(int y=0;y<T;y++){
     for(int k=0;k<16;k++){
       int a[3],b[3];pairs(k,a,b);auto &h=st[y][k];
       struct Ray{int o,i,di,sgn;};Ray rr[3][2];int nr[3]={};
       for(int j=0;j<3;j++){
         int q=s.vis[y][j],g=s.g[q],di=3-a[j]-b[j];
         int sign=(g==0?-1:1)*sg(a[j],b[j]);
         rr[a[j]][nr[a[j]]++]={out[q][0],in[q][0],di,sign};
         rr[b[j]][nr[b[j]]++]={out[q][1],in[q][1],di,sign};
       }
       for(int v=0;v<3;v++){
         assert(nr[v]==2);auto x=rr[v][0],z=rr[v][1];
         int dir=sg(x.di,z.di)*x.sgn*z.sgn*(k&8?-1:1),r[4]={x.o,z.o,x.i,z.i};if(dir<0)swap(r[1],r[3]);
         for(int i=0;i<4;i++){h.v[r[i]]=3*y+v;h.f[r[i]^1]=r[(i+1)%4];trans[r[i]^1][r[(i+1)%4]]|=1u<<k;}
       }
     }
   }
   for(int a=0;a<T;a++)for(int b=0;b<T;b++)for(int x=0;x<16;x++)compat[a][b][x]=ALLM;
   for(int a=0;a<T;a++)for(int b=a+1;b<T;b++){
    for(int x=0;x<16;x++){
     unsigned bad=0;
     for(int d:adj[a][b]){int e=st[a][x].f[d];if(which[e^1]==b){if(trans[e][d])assert(seg[d>>1]!=seg[e>>1]);bad|=trans[e][d];}}
     compat[a][b][x]=ALLM^bad;
    }
    for(int y=0;y<16;y++){unsigned ok=0;for(int x=0;x<16;x++)if(compat[a][b][x]>>y&1)ok|=1u<<x;compat[b][a][y]=ok;}
   }
 }
 bool face(int*F)const{
   int pred[D];fill(pred,pred+D,-1);for(int i=0;i<D;i++)if(F[i]>=0){assert(pred[F[i]]<0);pred[F[i]]=i;}
   bool seen[D]={};int excess=0,cap=0,faces=0,usedR[2]={},n2=0;
   for(int d=0;d<D;d++)if(pred[d]<0){int k=d,m=0;while(k>=0){assert(!seen[k]);seen[k]=1;m+=weight[k];k=F[k];}
     excess+=max(0,m-4);if(excess>8)return false;}
   for(int d=0;d<D;d++)if(!seen[d]){
     int k=d,m=0,l=0,br=0,tv=0,sn=0;bool outer=false;
     do{assert(k>=0&&!seen[k]);seen[k]=1;outer|=(k==bo[0]);m+=weight[k];l++;
        if(k>=80&&(k&1))br++;if(which[k]>=0)tv|=1<<which[k];else sn+=(bv[k]>=22);k=F[k];
     }while(k!=d);
     if(++faces>20)return false;
     if(outer){assert(m==0&&l==4);continue;}
     if(m<2||(m&1))return false;
     if(m==2){if(br<1||br>2||sn||l!=(br==1?4:6)||__builtin_popcount((unsigned)tv)!=2)return false;cap+=br;n2++;}
     excess+=max(0,m-4);if(excess>8)return false;
   }
   return cap<=4&&excess<=2*(n2+4-cap);
 }

 bool lam(const int*c)const{
   if(c[0]<0||c[1]<0||c[2]<0||c[3]<0)return true;
   auto f=[&](int a)->const vector<unsigned char>&{return opt[s.tp[a]][s.tp[a+1]][c[a]][c[a+1]];};
   for(int a:f(0))for(int b:f(2))if(compatibleCode(a,b))return true;
   return false;
 }
 void run(Count&n,Shape::Option const&z)const{
   int F[D],c[T];unsigned allow[T];copy(base,base+D,F);fill(c,c+T,-1);
   copy(z.a,z.a+T,allow);
   auto rec=[&](auto&& self,int k)->void{
    if(k==6){
     n.full++;int nv=0;bool seen[D]={};
     for(int i=0;i<D;i++)if(!seen[i]){int j=i;do{assert(j>=0&&!seen[j]);seen[j]=1;j=F[j];}while(j!=i);nv++;}
     if(nv!=20)return;n.sphere++;
     int uf[V];iota(uf,uf+V,0);auto find=[&](int a){while(uf[a]!=a)a=uf[a];return a;};
     auto point=[&](int d){return which[d]<0?bv[d]:(int)st[which[d]][c[which[d]]].v[d];};
     for(int j=0;j<E;j++)uf[find(point(2*j))]=find(point(2*j+1));
     for(int v=1;v<V;v++)if(find(v)!=find(0))return;n.conn++;
     int g=0;for(int a=0;a<4;a+=2)g=gcd(g,abs(s.br[a][c[a]][s.A]-s.br[a+1][c[a+1]][s.A]));
     for(int a=4;a<6;a++)g=gcd(g,abs(s.br[a][c[a]][s.A]));
     if(g!=1){n.primfail++;return;}
     cout<<"SURVIVE "<<p<<" "<<L<<" "<<z.h<<" "<<z.e<<" "<<z.rho<<" ";for(int a:s.w)cout<<a;cout<<" ";
     for(int a:c)cout<<a<<",";cout<<"\n";cout.flush();return;
    }
    int y=-1,best=17,near=-1;
    for(int a=0;a<T;a++)if(c[a]<0){
       int v=__builtin_popcount(allow[a]),q=0;for(int b=0;b<T;b++)if(c[b]>=0)q+=(a<4&&(a^1)==b)*5+adj[a][b].size();
       if(v<best||(v==best&&q>near)){best=v;near=q;y=a;}
    }
    if(!best)return;
    unsigned tmp[T];copy(allow,allow+T,tmp);
    for(unsigned b0=allow[y];b0;b0&=b0-1){
      int a=bit(b0);c[y]=a;n.att[k+1]++;
      bool ok=true;
      for(int b=0;b<T;b++)if(c[b]<0){
        allow[b]&=compat[y][b][a];
        if(y<4&&(y^1)==b)allow[b]&=z.co[y][a];
        if(!allow[b])ok=false;
      }
      if(ok&&!lam(c)){n.lamfail++;ok=false;}
      if(ok){for(int d:dd[y])F[d^1]=st[y][a].f[d^1];if(face(F)){n.ps[k+1]++;self(self,k+1);}else n.capfail++;
        for(int d:dd[y])F[d^1]=-1;
      }else n.empty++;
      copy(tmp,tmp+T,allow);c[y]=-1;
    }
   };rec(rec,0);
 }
};
struct Gen{
 int L,p,pick,hmode;Word w{};int n[6]={},par[2][6],amount[2][6]={};Count t;
 Gen(int ll,int pp,int endpoint,int hm):L(ll),p(pp),pick(endpoint),hmode(hm){for(auto& x:par)fill(begin(x),end(x),-1);}
 void step(int k){
   if(k==14){
     t.words++;
     if((amount[0][0]&1)!=(amount[0][1]&1)||(amount[0][2]&1)!=(amount[0][3]&1)
          ||(amount[0][4]&1)!=(amount[0][5]&1))return;
     t.rankshape++;
     Shape sh(w,L,p);const auto all=sh.options();
     if(all.empty())return;
     bool ok=false;for(auto const& z:all)if(hmode<0||hmode==z.h){t.opt++;ok=true;}
     if(!ok)return;t.graph++;
     G g(sh);for(auto const&z:all)if(hmode<0||hmode==z.h)g.run(t,z);
     return;
   }
   int a=k>=L,j=(k-(k>=L?L:0))&1;
   for(int i=0;i<6;i++)if(n[i]<(i<4?2:3)&&(n[i]||i==0||i==4||n[i==5?4:(i&1?i-1:i-2)])
       &&(par[a][i]<0||par[a][i]==j)){
     if(!k&&pick>=0&&i!=pick)continue;
     int old=par[a][i];par[a][i]=j;n[i]++;amount[a][i]++;w[k]=i;
     step(k+1);n[i]--;amount[a][i]--;par[a][i]=old;
   }
 }
 void show()const{
  auto const& n=t;
  cout<<"TOTAL "<<p<<" "<<L<<" "<<pick<<" "<<hmode<<" "<<n.words<<" rankshape "<<n.rankshape<<" option "<<n.opt<<" graph "<<n.graph
      <<" full "<<n.full<<" sphere "<<n.sphere<<" conn "<<n.conn<<" primfail "<<n.primfail<<" chains ";
  for(int k=1;k<=6;k++)cout<<n.ps[k]<<"/"<<n.att[k]<<",";
  cout<<" capfail "<<n.capfail<<" lamfail "<<n.lamfail<<" incompat "<<n.empty<<"\n";cout.flush();
 }
};
int main(int argc,char**argv){
 setup();
 int only=argc>1?atoi(argv[1]):0,len=argc>2?atoi(argv[2]):0,
     pick=argc>3?atoi(argv[3]):-1,hm=argc>4?atoi(argv[4]):-1;
 for(int p:{1,2,3})if(!only||only==p)for(int L=1;L<14;L++)if((L%2)==(p==2)&&(!len||L==len)){
  Gen g(L,p,pick,hm);g.step(0);g.show();
 }
}

