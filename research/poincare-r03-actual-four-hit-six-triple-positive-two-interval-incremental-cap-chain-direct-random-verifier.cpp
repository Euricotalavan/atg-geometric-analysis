// Independent direct-orbit checks of R657 incremental path and feasible cap masks.
// Compile in same directory as exact replay.cpp; this does not run the full census.
#define main r657_replay_main
#include "replay.cpp"
#undef main
mt19937 rng(6572026);
struct Orbit{int w=0,l=0,r=0,y=0,j=0,o=0;};
void add(const Graph&g,Orbit&c,int d){c.w+=g.wt[d];c.l++;c.r|=g.rm[d];c.y|=g.tm[d];c.j|=g.jm[d];c.o|=g.om[d];}
bool validCap(const Orbit&c){int k=pc(c.r);return c.w==2&&!c.j&&pc(c.y)==2&&((k==1&&c.l==4)||(k==2&&c.l==6&&(c.r==5||c.r==10)));}
bool validClosed(const Orbit&c){if(c.o)return c.w==0&&c.l==4&&!c.r&&!c.j;return c.w>=2&&!(c.w%2)&&(c.w!=2||validCap(c));}
void fixed(const Graph&g,const int*cur,int*F){copy(g.base,g.base+D,F);for(int y=0;y<T;y++)if(cur[y]>=0)for(int d:g.dd[y])F[d^1]=g.st[y][cur[y]].f[d^1];}
int directCap(const Graph&g,const unsigned*dom){
 int possible=0;int cur[T],F[D]; // mark all exact 2-state closed m2 cycles by cuff mask
 for(int a=0;a<T;a++)for(int b=a+1;b<T;b++)for(unsigned X=dom[a];X;X&=X-1)for(unsigned Z=dom[b];Z;Z&=Z-1){
  fill(cur,cur+T,-1);cur[a]=__builtin_ctz(X);cur[b]=__builtin_ctz(Z);fixed(g,cur,F);
  for(int j=0;j<4;j++){int d=g.bo[j]^1,k=d;Orbit c;do{add(g,c,k);k=F[k];}while(k>=0&&k!=d&&c.l<=6);if(k==d&&validCap(c))possible|=1<<c.r;}
 }
 vector<int> masks;for(int i=1;i<16;i++)if(possible>>i&1)masks.push_back(i);int best=0;
 for(int m=0;m<(1<<masks.size());m++){int v=0,n=0;bool ok=true;for(int j=0;j<(int)masks.size();j++)if(m>>j&1){if(v&masks[j])ok=false;v|=masks[j];n++;}if(ok)best=max(best,n);}return best;
}
bool directPartial(const Graph&g,const int*cur,int U,int&ex,int&faces,int&n2){
 int F[D],pred[D];fixed(g,cur,F);fill(pred,pred+D,-1);for(int d=0;d<D;d++)if(F[d]>=0){assert(pred[F[d]]<0);pred[F[d]]=d;}
 bool seen[D]={},ok=true;ex=faces=n2=0;
 for(int d=0;d<D;d++)if(pred[d]<0){Orbit c;for(int k=d;k>=0;k=F[k]){assert(!seen[k]);seen[k]=true;add(g,c,k);}ex+=max(0,c.w-4);}
 for(int d=0;d<D;d++)if(!seen[d]){Orbit c;int k=d;do{assert(k>=0&&!seen[k]);seen[k]=true;add(g,c,k);k=F[k];}while(k!=d);ex+=max(0,c.w-4);faces++;if(!validClosed(c))ok=false;if(!c.o&&c.w==2)n2++;}
 return ok&&ex<=2*U&&faces<=20&&n2<=U;
}
int main(){
 genFull("",{},-1);assert(fullSeq.size()==280);int charts=0,capTrials=0,partialTrials=0,pass=0,fail=0;
 for(int L=1;L<18;L++){int p=(L&1)?2:1;for(int o=0;o<2;o++){if((L&1)&&o!=1)continue;auto W=wordsFull(L,o);
  for(int k=0;k<24;k++){Graph g(W[rng()%W.size()],p);charts++;for(int t=0;t<12;t++){
    unsigned dom[T];for(int i=0;i<T;i++){dom[i]=0;for(int j=0;j<16;j++)if((rng()%4)==0)dom[i]|=1<<j;if(!dom[i])dom[i]=1<<(rng()%16);}
    if(t<2){assert(g.capMax(dom)==directCap(g,dom));capTrials++;}
    int order[T];iota(order,order+T,0);shuffle(order,order+T,rng);int cur[T];fill(cur,cur+T,-1);int dep=rng()%7;for(int i=0;i<dep;i++){int y=order[i],r=rng()%pc(dom[y]);unsigned z=dom[y];while(r--)z&=z-1;cur[y]=__builtin_ctz(z);dom[y]=1<<cur[y];}
    int U=g.capMax(dom),ex,faces,n2;bool a=directPartial(g,cur,U,ex,faces,n2);auto P=g.init;bool b=P.excess<=2*U&&P.n2<=U;for(int i=0;i<dep&&b;i++){int y=order[i];for(int d:g.dd[y])if(!g.link(P,d^1,g.st[y][cur[y]].f[d^1],U)){b=false;break;}}
    assert(a==b);if(a){assert(P.excess==ex&&P.faces==faces&&P.n2==n2);pass++;}else fail++;partialTrials++;
   }
  }
 }}
 for(int j=1;j<=3;j++)for(int a=0;a<2;a++){auto W=wordsRank1(j,a);for(int k=0;k<24;k++){Graph g(W[rng()%W.size()],3);charts++;for(int t=0;t<12;t++){
    unsigned dom[T];for(int i=0;i<T;i++){dom[i]=0;for(int z=0;z<16;z++)if((rng()%4)==0)dom[i]|=1<<z;if(!dom[i])dom[i]=1<<(rng()%16);}
    if(t<2){assert(g.capMax(dom)==directCap(g,dom));capTrials++;}
    int order[T];iota(order,order+T,0);shuffle(order,order+T,rng);int cur[T];fill(cur,cur+T,-1);int dep=rng()%7;for(int i=0;i<dep;i++){int y=order[i],r=rng()%pc(dom[y]);unsigned z=dom[y];while(r--)z&=z-1;cur[y]=__builtin_ctz(z);dom[y]=1<<cur[y];}
    int U=g.capMax(dom),ex,faces,n2;bool A=directPartial(g,cur,U,ex,faces,n2);auto P=g.init;bool B=P.excess<=2*U&&P.n2<=U;for(int i=0;i<dep&&B;i++){int y=order[i];for(int d:g.dd[y])if(!g.link(P,d^1,g.st[y][cur[y]].f[d^1],U)){B=false;break;}}assert(A==B);if(A){assert(P.excess==ex&&P.faces==faces&&P.n2==n2);pass++;}else fail++;partialTrials++;
  }}}
 cout<<"DIRECT CHECK charts "<<charts<<" cap domains "<<capTrials<<" partial fragments "<<partialTrials<<" pass "<<pass<<" fail "<<fail<<" equal all\n";
}
