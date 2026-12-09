// Deterministic synthetic training cases. No external data or randomness.
export function cases(){
 const result=[];
 const domains=[
 ['infrastructure','host','cpu','online'],
 ['itsm','incident','priority','resolved'],
 ['ai-agents','task','attempts','complete'],
 ['finance','entry','amountCents','reconciled'],
 ['ecommerce','sku','quantity','available']
 ];
 for(const [domain,idKey,metric,flag] of domains) for(let n=1;n<=20;n++){
  const count=2+n%5;
  const rows=Array.from({length:count},(_,i)=>({[idKey]:domain+'-'+n+'-'+(i+1),[metric]:n*10+i*3,[flag]:i%2===0}));
  const fields=[idKey,metric,flag];
  const table='@table('+fields.join(',')+')[\n'+rows.map(row=>fields.map(k=>JSON.stringify(row[k])).join('|')).join('\n')+'\n]';
  const value={batch:n,items:rows};
  const sxl='{batch:'+n+',items:'+table+'}';
  const filtered=rows.filter(row=>row[flag]);
  const filteredTable='@table('+fields.join(',')+')[\n'+filtered.map(row=>fields.map(k=>JSON.stringify(row[k])).join('|')).join('\n')+'\n]';
  const transformed={batch:n,items:filtered};
  const transformedSxl='{batch:'+n+',items:'+filteredTable+'}';
  const malformed=sxl.slice(0,-1);
  const base={exampleId:domain+'/generated-'+String(n).padStart(2,'0'),specVersion:'0.2',license:'Apache-2.0'};
  const instruction='Create an SXL core 0.2 object with numeric batch '+n+' and an items table with columns '+fields.join(', ')+'. Preserve row order and types.';
  const input=rows.map(row=>fields.map(k=>k+'='+JSON.stringify(row[k])).join('; ')).join('\n');
  const records=[
   {...base,task:'generation',instruction,input,output:sxl},
   {...base,task:'conversion',instruction:'Convert JSON to SXL core 0.2.',input:JSON.stringify(value),output:sxl},
   {...base,task:'conversion',instruction:'Convert SXL to JSON.',input:sxl,output:JSON.stringify(value)},
   {...base,task:'comprehension',instruction:'How many items have '+flag+' equal to true?',input:sxl,output:String(filtered.length)},
   {...base,task:'correction',instruction:'Repair the missing final object delimiter without changing any values.',input:malformed,output:sxl},
   {...base,task:'transformation',instruction:'Keep only items with '+flag+' equal to true. Preserve batch, row order, fields and types. Return SXL.',input:sxl,output:transformedSxl}
  ];
  result.push({value,sxl,transformed,transformedSxl,malformed,records});
 }
 return result;
}
