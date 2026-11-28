(() => {
  const number=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2});
  const escape=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const paths={
    area:'<rect x="7" y="3" width="10" height="18" rx="1.5"/><path d="M7 7h4M7 11h3M7 15h4M7 19h3"/>',
    bed:'<path d="M3 6v22m0-7h26v7M3 17h26v4"/><rect x="7" y="11" width="7" height="6" rx="2"/><path d="M16 13h9a4 4 0 0 1 4 4v4"/>',
    bath:'<path d="m4 4 2.5 2.5M13.5 6.5a4.95 4.95 0 0 0-7 7M15 5 5 15M14 17v.01M10 16v.01M13 13v.01M16 10v.01M17 14v.01M20 11v.01M11 20v.01"/>',
    car:'<path d="M4 22H2v-7l5-1 4-6h10l5 7h4v7h-3M12 22h8M9 14h16M16 8v6"/><circle cx="8" cy="22" r="3.5"/><circle cx="24" cy="22" r="3.5"/>',
    pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    total:'<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>'
  };
  const icon=kind=>{const profile=kind==='bed'||kind==='car';return '<svg class="fact-icon'+(profile?' fact-icon-'+kind:'')+'" viewBox="0 0 '+(profile?'32 32':'24 24')+'" aria-hidden="true">'+paths[kind]+'</svg>';};
  const entries=p=>[
    {kind:'area',label:'Metragem',value:p.area,text:number.format(Math.trunc(p.area))+' m²',description:(p.areaLabel||'Metragem')+': '+number.format(p.area)+' m²'},
    {kind:'bed',label:'Quartos',value:p.bedrooms,text:String(p.bedrooms),description:p.bedrooms+' '+(p.bedrooms===1?'quarto':'quartos')},
    {kind:'bath',label:'Banheiros',value:p.bathrooms,text:String(p.bathrooms),description:p.bathrooms+' '+(p.bathrooms===1?'banheiro':'banheiros')},
    {kind:'car',label:'Vagas',value:p.parking,text:String(p.parking),description:p.parking+' '+(p.parking===1?'vaga':'vagas')}
  ].filter(f=>Number.isFinite(f.value)&&f.value>=0);
  const inline=p=>entries({...p,area:Math.trunc(p.area)}).map(f=>'<span class="property-fact" data-fact="'+f.kind+'" role="group" aria-label="'+escape(f.description)+'">'+icon(f.kind)+'<strong>'+escape(f.text)+'</strong></span>').join('');
  const summary=p=>{
    const primary=entries(p).map(f=>'<div class="summary-fact" title="'+escape(f.description)+'"><span class="metric-label">'+f.label+'</span><span class="metric-value">'+icon(f.kind)+'<strong>'+escape(f.text)+'</strong></span></div>').join('');
    const extra=(p.extraFacts||[]).filter(f=>f.label&&f.value).map(f=>{
      const value=f.kind==='total'?String(f.value).replace(/,\d+(?=\s*m²)/,''):f.value;
      return '<div class="supplementary-fact"><span class="metric-label">'+escape(f.label)+'</span><span class="metric-value">'+icon(f.kind)+'<strong>'+escape(value)+'</strong></span></div>';
    }).join('');
    return primary+(extra?'<div class="summary-extras">'+extra+'</div>':'');
  };
  const street=p=>p.streetName?icon('pin')+'<span>'+escape(p.streetName)+'</span>':'';
  const savings=p=>{const amount=p.marketReference-p.price;if(!Number.isFinite(amount)||amount<=0)return '';const value=amount%1000===0?number.format(amount/1000)+' mil':number.format(amount);return '<span class="property-savings-badge">R$ '+value+' abaixo do mercado</span>';};
  window.PropertyFacts=Object.freeze({inline,summary,street,icon,savings});
})();
