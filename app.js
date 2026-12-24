const products=[["Rombo Andino", "Geométrico", "Rombos que destacan el centro del asiento.", ["4-0", "4-1", "4-2", "4-3"]], ["Cumbre", "Deportivo", "Paneles definidos con presencia deportiva.", ["5-0", "5-1", "5-2", "5-3"]], ["Ruta", "Sobrio", "Líneas sobrias para renovar el interior.", ["6-0", "6-1", "6-2", "6-3"]], ["Mosaico", "Geométrico", "Geometría pequeña y textura visual.", ["7-0", "7-1", "7-2", "7-3"]], ["Terraza", "Deportivo", "Costuras escalonadas con carácter.", ["8-0", "8-1", "8-2", "8-3"]], ["Distinción", "Elegante", "Un acabado elegante para tu cabina.", ["9-0", "9-1", "9-2", "9-3"]], ["Esencial", "Sobrio", "Líneas discretas y un estilo limpio.", ["10-0", "10-1", "10-2"]], ["Contraste", "Contrastante", "Acentos de color que marcan la diferencia.", ["11-0", "11-1", "11-2", "11-3"]], ["Cacao", "Cálido", "Tonos cálidos para un ambiente acogedor.", ["12-0", "12-1", "12-2", "12-3"]], ["Relieve", "Texturado", "Un patrón central que atrae la mirada.", ["13-0", "13-1"]], ["Prisma", "Geométrico", "Geometría y combinaciones con personalidad.", ["14-0", "14-1", "14-2", "14-3"]], ["Impulso", "Deportivo", "Franjas y costuras de aire deportivo.", ["15-0", "15-1"]], ["Horizonte", "Sobrio", "Líneas continuas para un estilo sobrio.", ["16-0", "16-1"]], ["Trenzado", "Texturado", "Costuras entrelazadas como protagonista.", ["17-0", "17-1"]], ["Flecha", "Geométrico", "Un patrón direccional que resalta el asiento.", ["18-0", "18-1"]]];const assets={},pic=n=>assets[n]||'img/'+n+'.webp', $=s=>document.querySelector(s), el=id=>$('#'+id), code=i=>'TJ-'+String(i+1).padStart(2,'0')
const materials=['Tacto cuero','Americano liso','Pranna','Detroit','Americano Premium','Cuero natural'],descriptions=['Apariencia de cuero para el uso diario.','Superficie uniforme y líneas limpias.','Textura marcada que resalta los detalles.','Textura con carácter para estilos sobrios o deportivos.','Para quienes priorizan el tacto y el acabado.','Vetas y textura naturales. Consulta los cuidados.'], extras=['Perilla y capucha','Pisos y techos','Volantes','Puertas','Codera central','Costuras','Tapetes']
const form=el('form'), fields=form.elements, modal=el('modal'), quote=el('quote')
function options(name,list,first){fields[name].add(new Option(first,''));list.forEach(x=>fields[name].add(new Option(x,x)))}
options('design',products.map((p,i)=>code(i)+' '+p[0]),'Quiero asesoría')
options('mat',materials,'Por definir')
options('extra',extras,'Ninguno')
function ask(i,m,s){
 if(i!=null)fields.design.selectedIndex=i+1
 if(m!=null)fields.mat.selectedIndex=m+1
 if(s!=null)fields.extra.selectedIndex=s+1
 if(modal.open)modal.close()
 quote.showModal()
}
form.onsubmit=e=>{
 e.preventDefault()
 let lines=['Hola, Tapiz Juliaca. Quisiera una cotización.']
 for(const [key,v] of new FormData(form))if(v.trim()&&v!='Por definir')lines.push(fields[key].labels[0].firstChild.textContent+': '+v.trim())
 lines.push('¿Me confirman disponibilidad, precio con instalación y plazo de entrega?')
 window.open('https://wa.me/51931039672?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener,noreferrer')
}
document.querySelectorAll('[data-quote]').forEach(b=>b.onclick=()=>ask())
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
el('menu').onclick=()=>el('menu').setAttribute('aria-expanded',$('nav').classList.toggle('show'))
$('nav').onclick=()=>{$('nav').classList.remove('show');el('menu').setAttribute('aria-expanded','false')}
const featured=[0,5,8,11]
let slide=0
function show(d){
 slide=(slide+d+featured.length)%featured.length
 const i=featured[slide],p=products[i]
 el('cover').src=pic(p[3][0]);el('cover').alt=p[0]
 el('feature').innerHTML='<span>'+code(i)+'</span>'+p[0]
 el('feature').onclick=()=>openItem(i)
}
el('next').onclick=()=>show(1);el('prev').onclick=()=>show(-1);show(0)
let fav=new Set(),filter='Todos',all=false
try{fav=new Set(JSON.parse(localStorage.getItem('tapiz-fav')||'[]'))}catch{}
const filters=['Todos',...new Set(products.map(p=>p[1])),'Favoritos']
function pick(v){filter=v;all=false;render()}
function heart(i,full=false){
 const on=fav.has(i),label=on?'Quitar de favoritos':'Guardar en favoritos'
 return '<button class="save '+(on?'on':'')+'" aria-label="'+label+' '+products[i][0]+'" aria-pressed="'+on+'" onclick="toggle('+i+')"><svg><use href="#heart"/></svg>'+(full?label:'')+'</button>'
}
function toggle(i){
 if(fav.has(i))fav.delete(i);else fav.add(i)
 try{localStorage.setItem('tapiz-fav',JSON.stringify([...fav]))}catch{}
 render()
 if(modal.open)$('#detail .save').outerHTML=heart(i,true)
}
function render(){
 el('count').textContent=fav.size
 el('saved').classList.toggle('on',fav.size>0)
 el('filters').innerHTML=filters.map((v,i)=>'<button aria-pressed="'+(v===filter)+'" class="'+(v===filter?'active':'')+'" onclick="pick(filters['+i+'])">'+v+'</button>').join('')
 const ids=products.map((p,i)=>i).filter(i=>filter==='Todos'||filter===products[i][1]||filter==='Favoritos'&&fav.has(i))
 el('total').textContent=ids.length+(ids.length===1?' diseño':' diseños')
 el('grid').innerHTML=ids.slice(0,all?15:6).map(i=>{
 const p=products[i]
 return '<article><button class="card" onclick="openItem('+i+')"><span class="crop"><img loading="lazy" src="'+pic(p[3][0])+'" alt="'+p[2]+'"></span><span class="meta">'+code(i)+' &nbsp; / &nbsp; '+p[1]+'</span><strong>'+p[0]+'</strong></button>'+heart(i)+'</article>'
 }).join('')||'<p>Usa el corazón de cada diseño para guardarlo aquí.</p>'
 el('more').hidden=ids.length<=6||all
}
el('saved').onclick=()=>{pick('Favoritos');el('catalogo').scrollIntoView();el('filters').scrollLeft=el('filters').scrollWidth}
el('more').onclick=()=>{all=true;render()}
function openItem(i){
 const [name,category,desc,photos]=products[i]
 el('detail').innerHTML='<div class="product"><div class="viewer"><img id="mainpic" alt="'+name+'"></div><div class="info"><small>'+code(i)+' / '+category+'</small><h2>'+name+'</h2><p>'+desc+'</p><div class="thumbs">'+photos.map((src,j)=>'<button aria-label="Foto '+(j+1)+'"><img src="'+pic(src)+'" alt=""></button>').join('')+'</div><p>Elige color base, contraste y costura. El precio depende de tu vehículo y del acabado.</p><button class="cta" onclick="ask('+i+')">Cotizar este diseño</button>'+heart(i,true)+'</div></div>'
 const thumbs=document.querySelectorAll('.thumbs button')
 thumbs.forEach((b,j)=>b.onclick=()=>{el('mainpic').src=pic(photos[j]);thumbs.forEach(t=>t.classList.toggle('active',t===b))})
 thumbs[0].click();modal.showModal();modal.scrollTop=0
}
el('mats').innerHTML=materials.map((m,i)=>'<button onclick="ask(null,'+i+')" title="Cotizar con este material"><b>'+m+'</b> · '+descriptions[i]+'</button>').join('')
el('extras').innerHTML=extras.map((s,i)=>'<button class="card" onclick="ask(null,null,'+i+')" aria-label="Cotizar '+s+'"><span class="crop"><img loading="lazy" src="'+pic((21+i)+'-0')+'" alt=""></span><strong>'+s+'</strong></button>').join('')
render()
