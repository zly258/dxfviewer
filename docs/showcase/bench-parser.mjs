import fs from 'node:fs';
import {DXFParser} from '../../dist/threejs-dxf-loader.esm.mjs';
const files=['planetary_gearbox_2d.dxf','plant_layout_huge_2d.dxf','million_elements_stress_2d.dxf'];
const out=[];
for (const f of files) {
 const raw=fs.readFileSync('examples/samples/'+f,'utf8');
 const measurements=[];let count=0;
 for (let i=0;i<3;i++){const t=performance.now(); const data=new DXFParser().parse(raw); measurements.push(Math.round(performance.now()-t));count=data.entities.length;}
 const row={file:f,bytes:fs.statSync('examples/samples/'+f).size,entities:count,parse_ms:measurements,median_parse_ms:[...measurements].sort((a,b)=>a-b)[1]};out.push(row);console.log(JSON.stringify(row));
}
fs.writeFileSync('docs/showcase/parser-results.json',JSON.stringify(out,null,2)+'\n');
