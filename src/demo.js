// Local QA controller uses the same movement inputs and physics as a player.
export function demoInput(state,targetIndex,mistakes){
 const {pos,grounded,deathCount,platforms}=state;
 if(mistakes&&deathCount<2)return {keys:['KeyD'],jump:false,targetIndex:1};
 let i=targetIndex;
 if(i<platforms.length-1&&grounded&&Math.abs(pos.y-platforms[i].y)<.001&&Math.hypot(pos.x-platforms[i].x,pos.z-platforms[i].z)<platforms[i].r-.18)i++;
 const target=platforms[i],previous=platforms[i-1],dx=target.x-pos.x,dz=target.z-pos.z,keys=[];
 if(Math.hypot(dx,dz)>.08){if(Math.abs(dx)>.07)keys.push(dx>0?'KeyD':'KeyA');if(Math.abs(dz)>.07)keys.push(dz>0?'KeyS':'KeyW');}
 return {keys,jump:grounded&&Math.hypot(pos.x-previous.x,pos.z-previous.z)>previous.r-.3,targetIndex:i};
}
