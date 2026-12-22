// 同帧反馈：闪白+粒子+跳分+音效；普通事件不屏震
export function onHit(e:{x:number,y:number,big:boolean},fx:any){
  fx.flash(e.x,e.y,e.big?1:0.5);
  fx.particles(e.x,e.y,e.big?40:22);
  fx.scorePop(e.x,e.y);
  fx.sound(e.big?'explode-big':'explode');
  if(e.big) fx.shake(2.2); // 仅大事件轻震
}
