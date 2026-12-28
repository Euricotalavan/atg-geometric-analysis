// R657 closed-positive t=6 pilot: exactly three length-two closed lists, no other closed visits.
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
struct Count{U words=0,full=0,sphere=0,actualconn=0,rankfail=0;U att[7]={},ps[7]={},capfail=0,lamfail=0,empty=0;};
struct G{
 string w;int p,L;
 int which[D],weight[D],base[D],bv[D],seg[E],bo[4],bi[4],end[8],en=0;
 int in[Q][2],out[Q][2],visit[T][3],tp[T],comp[Q],cnt[T]={};
 vector<int> dd[T],adj[T][T];
 struct St{
  int8_t f[D],v[D], residual[2];int8_t B[2];
 }st[T][16];
 uint16_t trans[D][D]={},compat[T][T][16];
 int add(int s){assert(en<E);seg[en]=s;return 2*en++;}
 G(string w0,int l,int pp):w(w0),p(pp),L(l){
   fill(which,which+D,-2);fill(base,base+D,-1);fill(bv,bv+D,-1);fill(end,end+8,-1);
   auto fix=[&](int d,int v){which[d]=-1;weight[d]=v>=22;bv[d]=v;};
   for(int y=0;y<T;y++){visit[y][0]=12+y;comp[12+y]=2+y/2;}
   for(int i=0;i<12;i++){int y=w[i]-'0';visit[y][1+cnt[y]++]=i;comp[i]=i>=L;}
   vector<int> rem;for(int i=1;i<4;i++)if(i!=p)rem.push_back(i);
   for(int a=0;a<2;a++)for(int r=0;r<2;r++){
      int k=a?L:0,n=a?12-L:L;
      int v0=a?(r?22+rem[0]:18+rem[0]):(r?22:18);
      int v1=a?(r?18+rem[1]:22+rem[1]):(r?22+p:18+p);
      for(int j=0;j<=n;j++){
        int d=add(k+j+a);
        if(!j){fix(d,v0);end[v0-18]=d;}else{out[k+j-1][r]=d;which[d]=w[k+j-1]-'0';weight[d]=1;}
        if(j==n){fix(d+1,v1);end[v1-18]=d+1;}else{in[k+j][r]=d+1;which[d+1]=w[k+j]-'0';weight[d+1]=1;}
      }
   }
   for(int z=0;z<3;z++)for(int r=0;r<2;r++)for(int j=0;j<2;j++){
     int y=2*z+j,n=2*z+(j^1),d=add(14+y);out[12+y][r]=d;in[12+n][r]=d+1;
     which[d]=y;which[d+1]=n;weight[d]=weight[d+1]=1;
   }
   for(int k=0;k<4;k++){int d=add(-1);bo[k]=d;bi[(k+1)%4]=d+1;fix(d,18+k);fix(d+1,18+(k+1)%4);}
   assert(en==E);
   for(int i=0;i<4;i++){base[bo[i]^1]=end[i];base[end[i]^1]=bi[i];base[bi[i]^1]=bo[i];base[end[i+4]^1]=end[i+4];}
   for(int d=0;d<D;d++){assert(which[d]>=-1);if(which[d]>=0)dd[which[d]].push_back(d);}
   for(int d=0;d<D;d++)if(which[d]>=0&&which[d^1]>=0){assert(which[d]!=which[d^1]);adj[which[d^1]][which[d]].push_back(d);}
   for(int y=0;y<T;y++){
     assert(cnt[y]==2);tp[y]=comp[visit[y][1]]+2*comp[visit[y][2]];
     for(int k=0;k<16;k++){
       int a[3],b[3];pairs(k,a,b);auto &h=st[y][k];h.B[0]=h.B[1]=0;
       struct Ray{int o,i,di,sgn;};vector<Ray> rr[3];
       for(int j=0;j<3;j++){
         int q=visit[y][j],g=comp[q],di=3-a[j]-b[j];
         int sign=(g==0?-1:1)*sg(a[j],b[j]);
         if(j)h.B[g]+=sg(a[j],b[j]);
         rr[a[j]].push_back({out[q][0],in[q][0],di,sign});rr[b[j]].push_back({out[q][1],in[q][1],di,sign});
       }
       for(int v=0;v<3;v++){
         assert(rr[v].size()==2);auto x=rr[v][0],z=rr[v][1];
         int dir=sg(x.di,z.di)*x.sgn*z.sgn*(k&8?-1:1),r[4]={x.o,z.o,x.i,z.i};if(dir<0)swap(r[1],r[3]);
         for(int i=0;i<4;i++){h.v[r[i]]=3*y+v;h.f[r[i]^1]=r[(i+1)%4];trans[r[i]^1][r[(i+1)%4]]|=1u<<k;}
       }
     }
   }
   for(int a=0;a<T;a++)for(int b=0;b<T;b++)for(int x=0;x<16;x++)compat[a][b][x]=ALL;
   for(int a=0;a<T;a++)for(int b=a+1;b<T;b++){
    for(int x=0;x<16;x++){
     unsigned bad=0;
     for(int d:adj[a][b]){int e=st[a][x].f[d];if(which[e^1]==b){if(trans[e][d])assert(seg[d>>1]!=seg[e>>1]);bad|=trans[e][d];}}
     if((a^1)==b)for(int y=0;y<16;y++)if(opt[tp[a]][tp[b]][x][y].empty())bad|=1u<<y;
     compat[a][b][x]=ALL^bad;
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
   int j[3],n=0;for(int a=0;a<6;a+=2)if(c[a]>=0&&c[a+1]>=0)j[n++]=a;
   if(n<2)return true;
   auto f=[&](int a)->const vector<unsigned char>&{return opt[tp[a]][tp[a+1]][c[a]][c[a+1]];};
   for(int a:f(j[0]))for(int b:f(j[1]))if(compatibleCode(a,b)){
    if(n==2)return true;
    for(int d:f(j[2]))if(compatibleCode(a,d)&&compatibleCode(b,d))return true;
   }
   return false;
 }
 void run(Count&n)const{
   int F[D],c[T];unsigned allow[T];copy(base,base+D,F);fill(c,c+T,-1);fill(allow,allow+T,ALL);
   auto rec=[&](auto&& self,int k)->void{
    if(k==6){
     n.full++;int nv=0;bool seen[D]={};
     for(int i=0;i<D;i++)if(!seen[i]){int j=i;do{assert(j>=0&&!seen[j]);seen[j]=1;j=F[j];}while(j!=i);nv++;}
     cout<<"FULL "<<p<<" "<<L<<" "<<w<<" faces "<<nv<<" states ";for(int z:c)cout<<z<<",";cout<<"\n";
     if(nv!=20)return;n.sphere++;
     int uf[V];iota(uf,uf+V,0);auto find=[&](int a){while(uf[a]!=a)a=uf[a];return a;};
     auto point=[&](int d){return which[d]<0?bv[d]:(int)st[which[d]][c[which[d]]].v[d];};
     for(int j=0;j<E;j++)uf[find(point(2*j))]=find(point(2*j+1));
     for(int v=1;v<V;v++)if(find(v)!=find(0))return;n.actualconn++;
     int wx[3],wy[3];bool integral=false,binary=false,oddGcd=false;
     for(int i=0;i<3;i++){auto &a=st[2*i][c[2*i]], &b=st[2*i+1][c[2*i+1]];
       wx[i]=a.B[0]-b.B[0];wy[i]=a.B[1]-b.B[1];binary|=wx[i]&1;integral|=wx[i]||wy[i];
     }
     for(int i=0;i<3;i++)for(int j=i+1;j<3;j++)if(wx[i]*wy[j]-wx[j]*wy[i]){n.rankfail++;return;}
     if(integral&&!binary){n.rankfail++;return;}
     cout<<"SURVIVE "<<p<<" "<<L<<" "<<w<<" ";for(int z:c)cout<<z<<",";cout<<"\n";
     return;
    }
    int y=-1,best=17,near=-1;
    for(int a=0;a<T;a++)if(c[a]<0){
       int v=__builtin_popcount(allow[a]),q=0;for(int b=0;b<T;b++)if(c[b]>=0)q+=((a^1)==b)*5+adj[a][b].size();
       if(v<best||(v==best&&q>near)){best=v;near=q;y=a;}
    }
    if(!best)return;
    unsigned tmp[T];copy(allow,allow+T,tmp);
    for(unsigned z=allow[y];z;z&=z-1){
      int a=bit(z);c[y]=a;n.att[k+1]++;
      bool ok=true;
      for(int b=0;b<T;b++)if(c[b]<0){allow[b]&=compat[y][b][a];if(!allow[b])ok=false;}
      if(ok&&!lam(c)){n.lamfail++;ok=false;}
      if(ok){for(int d:dd[y])F[d^1]=st[y][a].f[d^1];if(face(F)){n.ps[k+1]++;self(self,k+1);}else n.capfail++;
        for(int d:dd[y])F[d^1]=-1;
      }else n.empty++;
      copy(tmp,tmp+T,allow);c[y]=-1;
    }
   };rec(rec,0);
 }
};
vector<string> W;
void gen(string&s,int*n){
 if(s.size()==12){W.push_back(s);return;}
 for(int i=0;i<6;i++)if(n[i]<2&&(n[i]||((i&1)?n[i-1]:(!i||n[i-2])))){
  n[i]++;s.push_back('0'+i);gen(s,n);s.pop_back();n[i]--;
 }
}
bool admiss(const string&s,int L){
 int a[6];fill(a,a+6,-1);
 for(int q=0;q<12;q++){if(q==L)fill(a,a+6,-1);int y=s[q]-'0',k=(q-(q<L?0:L))&1;if(a[y]!=-1&&a[y]!=k)return false;a[y]=k;}
 return true;
}
int main(int argc,char**argv){
 setup();int n0[6]={};string s;gen(s,n0);assert(W.size()==155925);
 int only=argc>1?atoi(argv[1]):0,len=argc>2?atoi(argv[2]):0,limit=argc>3?atoi(argv[3]):W.size(),start=argc>4?atoi(argv[4]):0;
 for(int p:{1,2,3})if(!only||only==p)for(int L=1;L<12;L++)if((L%2)==(p==2)&&(!len||L==len)){
  Count n;for(int i=start;i<limit;i++)if(admiss(W[i],L)){n.words++;G g(W[i],L,p);g.run(n);}
  cout<<"TOTAL "<<p<<" "<<L<<" "<<start<<" "<<limit<<" "<<n.words<<" full "<<n.full<<" sphere "<<n.sphere<<" conn "<<n.actualconn<<" primitivefail "<<n.rankfail<<" chains ";
  for(int k=1;k<=6;k++)cout<<n.ps[k]<<"/"<<n.att[k]<<",";
  cout<<" capfail "<<n.capfail<<" lamfail "<<n.lamfail<<" incompat "<<n.empty<<"\n";cout.flush();
 }
}
