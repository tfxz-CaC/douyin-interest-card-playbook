// 生成预算+编队
export const COST={small:1,medium:3,elite:8};
export function planWave(budget:number){
  const list:string[]=[];let b=budget;
  while(b>=COST.elite&&Math.random()<0.3){list.push('elite');b-=COST.elite;}
  while(b>=COST.medium&&Math.random()<0.5){list.push('medium');b-=COST.medium;}
  while(b>=1){list.push('small');b-=1;}
  return list; // 再按一字/V字/环形/蛇形编队刷出
}
