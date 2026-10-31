export const SAVE_KEY='skybound-save-v2';
export const LEVELS = [
 {name:'First Light',subtitle:'Learn the leap.',description:'Broad landings. Gentle turns. Frequent flags.',steps:10,difficulty:1,seed:3,gap:2.3,rise:.15,radius:2.35,turn:.45,sway:1.5,checkpointEvery:2},
 {name:'Cloudstep',subtitle:'Find your rhythm.',description:'Narrower islands. Longer jumps. Build a rhythm.',steps:16,difficulty:2,seed:9,gap:3.3,rise:.35,radius:1.65,turn:.75,sway:2.4,checkpointEvery:4},
 {name:'The Old Observatory',subtitle:'Commit to the landing.',description:'Small landings. Sharp turns. Fewer second chances.',steps:22,difficulty:3,seed:17,gap:3.7,rise:.5,radius:1.3,turn:1.05,sway:2.8,checkpointEvery:8}
];
export function platformsFor(level){
 const p=[{x:0,y:0,z:0,r:4,checkpoint:true}];
 let y=0;
 for(let i=1;i<=level.steps;i++){
  const checkpoint=i%level.checkpointEvery===0||i===level.steps;
  y+=level.rise+(level.difficulty===3?(i%3===0?.2:-.1):0);
  p.push({x:Math.sin(i*level.turn+level.seed)*level.sway,y,z:-i*(level.gap+2),r:i===level.steps?4:checkpoint?level.radius+.6:level.radius,checkpoint});
 }
 return p;
}
export function landingSurface(pos,previousY,platforms){
 return platforms.find(p=>pos.y<=p.y&&previousY>=p.y&&Math.hypot(pos.x-p.x,pos.z-p.z)<p.r-.18);
}
export function formatTime(seconds){const n=Math.floor(seconds);return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;}
export function readSave(storage){try{const s=JSON.parse(storage.getItem(SAVE_KEY)||'{}');return {best:Array.from({length:3},(_,i)=>Number.isFinite(s.best?.[i])&&s.best[i]>0?s.best[i]:null),checkpoints:Array.from({length:3},(_,i)=>Number.isInteger(s.checkpoints?.[i])&&s.checkpoints[i]>=0&&s.checkpoints[i]<LEVELS[i].steps&&s.checkpoints[i]%LEVELS[i].checkpointEvery===0?s.checkpoints[i]:0)};}catch{return {best:[null,null,null],checkpoints:[0,0,0]};}}
