// Botón "Escuchar la historia": lee la ficha con la voz del propio móvil
{
  const b=document.getElementById('oir'),s=window.speechSynthesis;
  if(b&&s&&window.SpeechSynthesisUtterance){
    b.hidden=false;
    const fin=()=>{b.textContent='Escuchar la historia'};
    b.onclick=()=>{
      if(s.speaking){s.cancel();fin();return}
      const t=[...document.querySelectorAll('#texto p,#historia li')].map(e=>e.innerText).join('. ');
      const u=new SpeechSynthesisUtterance(t);u.lang='es-ES';u.rate=.95;u.onend=u.onerror=fin;s.speak(u);b.textContent='Parar';
    };
    addEventListener('pagehide',()=>s.cancel());
  }
}
