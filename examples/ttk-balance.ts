// 按击杀时间算血量，火力封顶x2
export const TTK={small:0.5,medium:1.5,elite:5,boss:30};
export function hp(kind:keyof typeof TTK,dps:number,powerTier:number){
  const scale=powerTier>=2?1.6:1; // x2后怪血x1.6，不秒杀
  return Math.round(dps*TTK[kind]*scale);
}
