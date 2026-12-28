#include <bits/stdc++.h>
using namespace std;
struct Cell {int type,r,kind,delta,other,par; bool shut;};
Cell a[8];int cap[2],lev[2],Ccap,Et,sgn,NP,NC; int w[16],m[16];
unsigned long long hits=0,nodes[17],ct[9][9]; bool firstout=false;
void leaf();
void go(int i,int k,int p,int c){
 ++nodes[i];
 if(i==16){if(k==8&&p==4&&c==4&&cap[0]==Et&&cap[1]==1&&lev[0]==(Ccap==Et?2:0)&&lev[1]==0){++hits; leaf(); }return;}
 for(int t=0;t<=k;t++){
  bool fresh=t==k;
  if(fresh&&k==8)continue;
  if(!fresh&&(a[t].shut||a[t].par!=(i&1)))continue;
  for(int ty=0;ty<2;ty++){ if(fresh?(ty==0?p==4:c==4):(ty!=a[t].type))continue;
   for(int r=0;r<2;r++){if(!fresh&&r!=a[t].r)continue; int u=1-r;
    int other=cap[u]*3+lev[u];if(!fresh&&other!=a[t].other)continue;
    for(int kind=0;kind<2;kind++){if(!fresh&&kind==a[t].kind)continue;
     int oldcap=cap[r],oldlev=lev[r];
     for(int d=-1;d<=1;d+=2){
      if(ty==0){if(d!=1)continue; // kind0=radial,kind1=P_J
       if(kind==0){if(lev[r]!=0)continue;cap[r]^=1;}
       else {if(cap[r]==Et||lev[r]!=(Ccap==Et?0:2))continue;}
      }else{ // kind0=outer,kind1=inner
       if(cap[r]!=Ccap||lev[r]!=(d==1?kind:kind+1))continue;
       if(!fresh&&d*a[t].delta!=sgn)continue;
       lev[r]+=d;
      }
      if(fresh)a[t]={ty,r,kind,d,other,i&1,false};else a[t].shut=true;
      w[i]=t;m[i]=ty*8+r*4+kind*2+(d==1);
      go(i+1,k+fresh,p+(fresh&&ty==0),c+(fresh&&ty==1));
      if(!fresh)a[t].shut=false;cap[r]=oldcap;lev[r]=oldlev;
     }
    }
   }
  }
 }
}

struct Total {uint64_t states=0,charts=0,col=0,tryN[9]={},pass[9]={},sphere=0,conn=0;};
Total TT[2][2][2];
struct Chart{
 static const int D=112,V=32;
 int to[D],wei[D],tar[D],label[D],base[D],loc[8][2][D],ord[8],mask[8];
 int wP[4],wC[4],p,outerRole;
 struct H{int out,in,miss,sg;};vector<H> h[24];
 Chart(const int *P,const int *C,int pp,int oo):p(pp),outerRole(oo){
  fill(tar,tar+D,-1);fill(base,base+D,-1);fill(label,label+D,-1);
  fill(wei,wei+D,1);fill(mask,mask+8,-1);
  for(auto&Y:loc)for(auto&Z:Y)fill(Z,Z+D,-1);
  copy(P,P+4,wP);copy(C,C+4,wC);
  vector<int> rem;for(int j=1;j<4;j++)if(j!=p)rem.push_back(j);
  int cuts[4]={24,24+p,24+rem[0],24+rem[1]};
  auto mark=[&](int d,int v){label[d]=v;wei[d]=v>=28;};
  auto visit=[&](int y,int d0,int d1,int o0,int o1,int a,int b){
   int z=3-a-b,sg=(a+1)%3==b?-1:1;
   tar[d0]=tar[o0]=tar[d1]=tar[o1]=y;
   label[d0]=label[o0]=3*y+a;label[d1]=label[o1]=3*y+b;
   h[3*y+a].push_back({o0,d0,z,sg});h[3*y+b].push_back({o1,d1,z,sg});
  };
  for(int j=0;j<4;j++)visit(P[j],2*j+1,2*(5+j)+1,2*(j+1),2*(5+j+1),0,1);
  mark(0,24);mark(9,24+p);mark(10,28);mark(19,28+p);
  for(int j=0;j<16;j++){
   int code=m[j],ty=code/8,r=(code%8)/4,kind=(code%4)/2;
   int k=ty?(kind?1-outerRole:outerRole):kind;
   int a=(r==0?k:2),b=(r==1?k:2);
   visit(w[j],2*(10+j)+1,2*(27+j)+1,2*(10+j+1),2*(27+j+1),a,b);
  }
  mark(20,24+rem[0]);mark(53,28+rem[1]);mark(54,28+rem[0]);mark(87,24+rem[1]);
  for(int j=0;j<4;j++){
   int prev=(j+3)%4;
   visit(C[j],2*(44+prev)+1,2*(48+prev)+1,2*(44+j),2*(48+j),0,1);
  }
  int ends[8];fill(ends,ends+8,-1);
  for(int d=0;d<104;d++)if(tar[d]<0){assert(label[d]>=24);ends[label[d]-24]=d;}
  for(int j=0;j<4;j++){int d=104+2*j;mark(d,24+j);mark(d+1,24+(j+1)%4);}
  for(int j=0;j<4;j++){int f=104+2*j,b=104+2*((j+3)%4)+1,e=ends[j],q=ends[j+4];assert(e>=0&&q>=0);base[f^1]=e;base[e^1]=b;base[b^1]=f;base[q^1]=q;}
  for(int y=0;y<8;y++)for(int z=0;z<3;z++){
   assert(h[3*y+z].size()==2);auto A=h[3*y+z][0],B=h[3*y+z][1];
   for(int s=0;s<2;s++){
    int par=((A.miss+1)%3==B.miss?1:-1)*A.sg*B.sg*(s?-1:1);
    array<int,4> ray=par>0?array<int,4>{A.out,B.out,A.in,B.in}:array<int,4>{A.out,B.in,A.in,B.out};
    for(int j=0;j<4;j++)loc[y][s][ray[j]^1]=ray[(j+1)%4];
   }
  }
  int adj[8][8]={};
  for(int e=0;e<56;e++){int a=tar[2*e],b=tar[2*e+1];if(a>=0&&b>=0){assert(a!=b);adj[a][b]++;adj[b][a]++;}}
  int used=0;
  for(int j=0;j<8;j++){int best=-1,bsc=-1;for(int y=0;y<8;y++)if(!(used>>y&1)){int q=0,t=0;for(int z=0;z<8;z++){t+=adj[y][z];if(used>>z&1)q+=adj[y][z];}if(q*100+t>bsc)best=y,bsc=q*100+t;}ord[j]=best;used|=1<<best;}
 }
 int nxt(int d){int y=tar[d^1];return y<0?base[d]:(mask[y]<0?-1:loc[y][mask[y]][d]);}
 bool bounds(bool full,Total& cnt){
  int pre[D],nx[D];fill(pre,pre+D,-1);bool seen[D]={};int excess=0,faces=0;
  int n2=0;
  for(int j=0;j<D;j++){int z=nx[j]=nxt(j);if(z>=0){assert(pre[z]==-1);pre[z]=j;}}
  for(int pass=0;pass<2;pass++)for(int j=0;j<D;j++)if(!seen[j]&&(pass||pre[j]<0)){
   int d=j,w=0,l=0,b=0,outer=0,tc[2]={-1,-1},nt=0,nJ=0;
   do{assert(!seen[d]);seen[d]=1;w+=wei[d];l++;b+=d>=104;outer+=d==104;
    if(tar[d]>=0){if(nt<2)tc[nt]=tar[d];nt++;}else if(label[d]>=28)nJ++;
    d=nx[d];
   }while(d>=0&&d!=j);
   if(d==j){
    faces++;
    if(outer){assert(l==4&&w==0);continue;}
    if(w==2){if(b<1||b>2||l!=2+2*b||nt!=2||nJ||tc[0]==tc[1]||++n2>4)return false;}else if(w<4||w%2)return false;
   }
   excess+=max(0,w-4);if(excess>8)return false;
  }
  if(full){if(faces!=26)return false;cnt.sphere++;
   int u[V];iota(u,u+V,0);auto root=[&](int x){while(x!=u[x])x=u[x];return x;};
   for(int e=0;e<56;e++)u[root(label[2*e])]=root(label[2*e+1]);
   for(int v=1;v<V;v++)if(root(v)!=root(0))return false;
   cnt.conn++;cout<<"SURVIVE "<<p<<' '<<outerRole<<' ';for(int j:wP)cout<<j;cout<<' ';for(int j:wC)cout<<j;cout<<' ';for(int j=0;j<16;j++)cout<<w[j]<<':'<<m[j]<<',';cout<<' ';for(int s:mask)cout<<s;cout<<endl;
  }
  return true;
 }
 void run(int depth,Total& cnt){
  if(depth==8)return;
  int y=ord[depth];for(int s=0;s<2;s++){mask[y]=s;cnt.tryN[depth+1]++;if(bounds(depth==7,cnt)){cnt.pass[depth+1]++;run(depth+1,cnt);}}mask[y]=-1;
 }
};
bool color(const int*P,const int*C){
 for(int eta=0;eta<2;eta++){
  int q[8],x[8];fill(q,q+8,-1);for(int j=0;j<16;j++){int y=w[j],z=(j&1)^(eta*((m[j]%8)/4));if(q[y]>=0)assert(q[y]==z);q[y]=z;}
  bool ok=true;for(int j=1;j<4;j++)if(q[P[j]]!=(q[P[0]]^(j&1))||q[C[j]]!=(q[C[0]]^(j&1)))ok=false;
  if(ok)return true;
 }return false;
}
void leaf(){auto&cnt=TT[Et][Ccap][sgn==1];cnt.states++;cout<<"STATE "<<Et<<' '<<Ccap<<' '<<sgn<<' ';for(int j=0;j<16;j++)cout<<char('0'+w[j])<<char('a'+m[j]);cout<<'\n';int P[4],C[4],p=0,c=0;for(int y=0;y<8;y++){if(a[y].type==0)P[p++]=y;else C[c++]=y;}assert(p==4&&c==4);
 do{do{cnt.charts++;if(!color(P,C))continue;cnt.col++;for(int pp:{1,3})for(int oo:{0,1}){Chart g(P,C,pp,oo);g.run(0,cnt);}}while(next_permutation(C+1,C+4));}while(next_permutation(P,P+4));
}

int main(){for(Et=0;Et<2;Et++)for(Ccap=0;Ccap<2;Ccap++)for(sgn=-1;sgn<=1;sgn+=2){
 if(Ccap==Et&&sgn<0)continue;
 cap[0]=1;cap[1]=Et;lev[0]=0;lev[1]=(Ccap==Et?2:0);hits=0;fill(nodes,nodes+17,0);firstout=false;go(0,0,0,0);
 cout<<Et<<' '<<Ccap<<' '<<sgn<<' '<<hits<<' ';for(auto v:nodes)cout<<v<<',';cout<<endl;auto&z=TT[Et][Ccap][sgn==1];cout<<"RIBBON "<<Et<<' '<<Ccap<<' '<<sgn<<' '<<z.states<<' '<<z.charts<<' '<<z.col<<' '<<z.sphere<<' '<<z.conn<<' ';for(int j=1;j<=8;j++)cout<<z.pass[j]<<'/'<<z.tryN[j]<<',';cout<<endl;
}}
