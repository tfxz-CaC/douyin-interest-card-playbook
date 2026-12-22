export class Pool<T>{private free:T[]=[];
 constructor(private make:()=>T){}
 get():T{return this.free.pop()??this.make();}
 put(o:T){if(this.free.length<512)this.free.push(o);}
}
