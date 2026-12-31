window.CubicaVisualData=()=>{const L=currentLayout;if(!L)return null;const r=(activeRoomIndex!==null&&project[activeRoomIndex])?project[activeRoomIndex]:null;
return{idx:activeRoomIndex,names:project.map(p=>p.name),name:r?r.name:'',L:L.L_in,W:L.W_in,polygon:roomPolygon?roomPolygon.map(p=>[p[0],p[1]]):null,railW:L.railW,railH:L.railH,gap:L.gap,color:params.color,colorLabel:L.colorLabel,stringerPaint:!!params.stringerPaint,
rails:L.perRailSegments.map(s=>[s.x0,s.y0,s.x1,s.y1]),stringers:L.perStringerSegments.flatMap(q=>q.segs.map(s=>[s.x0,s.y0,s.x1,s.y1])),hangers:L.perStringerSegments.flatMap(q=>q.hangers.map(h=>[h.x,h.y])),
items:L.specRows.filter(x=>x.num>0&&x.kind!=='area'&&x.label!=='Площадь').map(x=>({n:x.label,q:x.num,u:x.unit||'шт.'}))};};
