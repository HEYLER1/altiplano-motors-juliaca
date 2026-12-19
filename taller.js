const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function expand(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => expand(!nav.classList.contains('open'));
nav.onclick = () => expand(false);
document.addEventListener('keydown', e => { if(e.key === 'Escape') expand(false); });

const params = new URLSearchParams(location.search);
const source = (params.get('utm_source') || '').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,40);
if(source) for(const a of document.links) {
  if(a.getAttribute('href').includes('.html') && a.host === location.host) {
    const url = new URL(a.href);
    url.searchParams.set('utm_source',source);
    a.href = url.href;
  }
}
const form = document.querySelector('form');
if(form){
  const fields = form.elements;
  const service = params.get('servicio');
  fields.servicio.value = /^[0-4]$/.test(service) ? service : '3';
  for(const a of document.querySelectorAll('[data-id]')) {
    a.onclick = () => {fields.servicio.value = a.dataset.id;};
  }
  form.onsubmit = e => {
    e.preventDefault();
    for(const input of form.querySelectorAll('input,textarea')) {
      input.value = input.value.trim();
      if(!input.reportValidity()) return;
    }
    const msg = ['Hola, Altiplano Motors. Soy '+fields.nombre.value+'.',
      'Vehículo: '+fields.vehiculo.value+' ('+fields.combustible.value+')',
      'Servicio: '+fields.servicio.selectedOptions[0].text,
      'Consulta: '+fields.motivo.value,'¿Qué horarios tienen disponibles?',
      'Origen: '+(source || 'Web')].join('\n');
    location.assign('https://wa.me/51951842310?text='+encodeURIComponent(msg));
  };
}
