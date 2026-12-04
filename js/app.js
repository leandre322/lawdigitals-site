{
const ic = {
  net:'<svg viewBox="0 0 32 32" fill="none" stroke="#1592bd" stroke-width="2.4" stroke-linecap="round"><rect x="12" y="3" width="8" height="7" rx="1.5"/><rect x="3" y="22" width="8" height="7" rx="1.5"/><rect x="21" y="22" width="8" height="7" rx="1.5"/><path d="M16 10v6M7 22v-6h18v6"/></svg>',
  tel:'<svg viewBox="0 0 32 32" fill="none" stroke="#1592bd" stroke-width="2.4" stroke-linecap="round"><path d="M6 18v-3a10 10 0 0 1 20 0v3"/><rect x="4" y="17" width="5" height="8" rx="2"/><rect x="23" y="17" width="5" height="8" rx="2"/><path d="M26 25c0 3-4 4-8 4"/></svg>',
  edu:'<svg viewBox="0 0 32 32" fill="none" stroke="#1592bd" stroke-width="2.4" stroke-linejoin="round"><path d="M2 12l14-7 14 7-14 7z"/><path d="M8 15v7c4 4 12 4 16 0v-7"/><path d="M30 12v8"/></svg>',
  hw:'<svg viewBox="0 0 32 32" fill="none" stroke="#1592bd" stroke-width="2.4" stroke-linejoin="round"><rect x="3" y="5" width="26" height="17" rx="2"/><path d="M11 27h10M16 22v5"/></svg>'
};
const services = [
  {i:'net', t:'Services et solutions technologiques', d:'Nous concevons, installons et maintenons les infrastructures qui font tourner votre activité, et vous conseillons dans vos choix.', l:['Systèmes et réseaux informatiques','Télécoms','Développement de logiciels','Maintenance','Audit informatique et conseil']},
  {i:'tel', t:'Télémarketing', d:'Nous gérons vos campagnes d\'appels et la relation avec vos clients, avec des outils adaptés et maîtrisés.', l:['Télévente','Enquêtes et sondages','Serveur vocal interactif sous licence open source']},
  {i:'edu', t:'Formation et recyclage', d:'Vos équipes prennent en main les outils que nous mettons en place, et mettent leurs compétences à jour.', l:['Formations à la demande','Formation sur les solutions technologiques mises en place pour vous','Recyclage des compétences']},
  {i:'hw', t:'Matériels et équipements informatiques', d:'Nous fournissons un matériel fiable, choisi selon vos usages et votre budget.', l:['Ordinateurs de bureau et portables','Serveurs de dernière génération','Onduleurs de forte puissance pour salles serveurs','Accessoires','Groupes électrogènes']}
];
document.getElementById('svcList').innerHTML = services.map(s=>`<article class="svc"><div class="ic">${ic[s.i]}</div><h3>${s.t}</h3><p>${s.d}</p><ul>${s.l.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('');

const ok = '<svg><use href="#ok"/></svg>';
const plans = [
  {n:'PRO', f:'Pour les PME qui ont déjà un responsable informatique', d:'Un support auprès de votre responsable informatique interne : vous disposez d\'une expertise pour assurer le bon fonctionnement et l\'évolution de votre système informatique.', l:['Expertise en appui de votre équipe interne','Conseil sur l\'évolution de votre système','Assistance au bon fonctionnement du parc']},
  {n:'PRO+', f:'Pour confier tout votre informatique', d:'Une prise en charge complète de votre périmètre informatique, avec une veille préventive et des interventions régulières de maintenance pour garantir la stabilité de votre système.', l:['Prise en charge complète du parc','Veille préventive','Maintenance régulière planifiée','Stabilité du système garantie']},
  {n:'GOLD', f:'Pour les entreprises aux besoins métiers spécifiques', gold:1, d:'Tout le périmètre informatique et, au besoin, vos solutions métiers. Nos contrats d\'assistance et de maintenance vous assurent le meilleur confort d\'utilisation.', l:['Tout le contenu PRO+','Prise en charge des solutions métiers','Audit régulier','Veille technologique permanente','Interventions sur site','Accès privilégié aux éditeurs et constructeurs']}
];
document.getElementById('plans').innerHTML = plans.map(p=>`<article class="plan${p.gold?' gold':''}">${p.gold?'<span class="ribbon">Le plus complet</span>':''}<h3>Formule ${p.n}</h3><div class="for">${p.f}</div><p>${p.d}</p><ul>${p.l.map(x=>`<li>${ok}${x}</li>`).join('')}</ul><a class="btn ${p.gold?'sun':'tq'}" href="#contact" data-plan="${p.n}">Choisir ${p.n}</a></article>`).join('');

const steps = [
  {t:'Écoute', d:'Nous faisons le point avec vous sur votre activité, votre parc et vos priorités.'},
  {t:'Diagnostic', d:'Un audit de votre système informatique pour repérer risques et améliorations.'},
  {t:'Proposition', d:'Une offre claire : formule de support, matériel ou formation, avec devis détaillé.'},
  {t:'Mise en œuvre et suivi', d:'Installation, formation des équipes puis suivi régulier de votre système.'}
];
document.getElementById('steps').innerHTML = steps.map((s,i)=>`<div class="step"><div class="n">${i+1}</div><h3>${s.t}</h3><p>${s.d}</p></div>`).join('');

const opts = ['Pack Support PME, formule PRO','Pack Support PME, formule PRO+','Pack Support PME, formule GOLD','Systèmes, réseaux et télécoms','Développement de logiciel','Audit informatique et conseil','Télémarketing','Formation et recyclage','Fourniture de matériel','Autre demande'];
const sel = document.getElementById('obj');
sel.innerHTML = opts.map(o=>`<option>${o}</option>`).join('');
document.querySelectorAll('[data-plan]').forEach(a=>a.addEventListener('click',()=>{sel.value='Pack Support PME, formule '+a.dataset.plan}));

const esc = s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f = document.getElementById('f'), out = document.getElementById('out');
const v = id=>document.getElementById(id).value.trim();
f.addEventListener('submit',e=>{
  e.preventDefault();
  if(!v('nom')||!v('msg')){out.className='out on';out.textContent='Merci d\'indiquer au moins votre nom et votre message.';return}
  const body = `Objet : ${v('obj')}\nNom : ${v('nom')}\nEntreprise : ${v('ent')||'-'}\nTéléphone : ${v('tel')||'-'}\nE-mail : ${v('mail')||'-'}\n\n${v('msg')}`;
  const href = 'mailto:contact@lawdigitals.com?subject='+encodeURIComponent('Demande : '+v('obj'))+'&body='+encodeURIComponent(body);
  const wahref = 'https://wa.me/2290195964385?text='+encodeURIComponent(body);
  out.className='out on';
  out.innerHTML = `Votre demande est prête. Envoyez-la sur WhatsApp ou par e-mail à <b>contact@lawdigitals.com</b>, ou appelez-nous au <b>+229 01 95 96 43 85</b>.<pre>${esc(body)}</pre><div class="acts"><a class="btn tq" href="${esc(wahref)}">Envoyer sur WhatsApp</a><a class="btn ghost" href="${esc(href)}">Envoyer par e-mail</a><button type="button" class="btn ghost" id="cp">Copier le texte</button></div>`;
  document.getElementById('cp').addEventListener('click',async ev=>{
    try{await navigator.clipboard.writeText(body);ev.target.textContent='Texte copié'}catch(_){ev.target.textContent='Copie impossible, sélectionnez le texte'}
  });
});
document.getElementById('yr').textContent = new Date().getFullYear();
}
