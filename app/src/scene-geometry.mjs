export function clampZoom(value) { return Math.max(.85, Math.min(4, value)); }
export function sceneTransform(viewport, scene, camera) {
  const fit = Math.min(viewport.width / scene.width, viewport.height / scene.height);
  const scale = fit * camera.zoom;
  return {scale, x:viewport.width / 2 - camera.x * scale, y:viewport.height / 2 - camera.y * scale};
}
export function projectPoint(point, transform) {
  return {x:transform.x+point.x*transform.scale,y:transform.y+point.y*transform.scale};
}
export function unprojectPoint(point, transform) {
  return {x:(point.x-transform.x)/transform.scale,y:(point.y-transform.y)/transform.scale};
}
export function statusPresentation(status, stale=false) {
  if(stale || !status) return {tone:'unknown',symbol:'?',label:stale?'Dados desatualizados':'Aguardando dados'};
  const map={running:{tone:'running',symbol:'↗',label:'Trabalhando'},idle:{tone:'idle',symbol:'·',label:'Disponível'},paused:{tone:'paused',symbol:'Ⅱ',label:'Pausado'},error:{tone:'error',symbol:'!',label:'Erro'}};
  return map[status] || {tone:'unknown',symbol:'?',label:status};
}
