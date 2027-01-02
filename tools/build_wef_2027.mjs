/* Construit assets/wef-2027.js à partir du champ wef_fojr_2027 de assets/data/metiers-ia-{ch,fr}.json.
   Une seule copie pour /ch/, /fr/ et Trajectoires. À relancer après une modification de ce champ,
   avant tools/build_tableaux_trajectoires.mjs :
   node tools/build_wef_2027.mjs            (--check : compare sans écrire) */
import fs from 'node:fs';
const root = new URL('../assets/', import.meta.url);
/* intitulés du WEF traduits par l'observatoire */
const ROLES = {
  'Mathematicians, actuaries and statisticians': ['mathématiciens, actuaires et statisticiens', 'Mathematiker, Aktuare und Statistiker', 'matematici, attuari e statistici'],
  'Sales, account, and relationship managers': ['responsables commerciaux et grands comptes', 'Vertriebs-, Key-Account- und Kundenbetreuer', 'responsabili commerciali e grandi clienti'],
  'Nurses': ['infirmiers', 'Pflegefachpersonen', 'infermieri'],
  'Accounting, bookkeeping and payroll clerks': ['employés de comptabilité et de paie', 'Angestellte in Buchhaltung und Lohnwesen', 'impiegati di contabilità e paghe'],
  'Administrative assistants': ['assistants administratifs', 'Verwaltungsassistenten', 'assistenti amministrativi'],
  'Data analysts and scientists': ['analystes et scientifiques des données', 'Datenanalysten und Data Scientists', 'analisti e scienziati dei dati'],
  'Accountants and auditors': ['comptables et auditeurs', 'Buchhalter und Wirtschaftsprüfer', 'contabili e revisori'],
  'Security management specialists': ['spécialistes de la gestion de la sécurité', 'Spezialisten für Sicherheitsmanagement', 'specialisti della gestione della sicurezza'],
  'Data engineers': ['ingénieurs de données', 'Data Engineers', 'ingegneri dei dati'],
  'Information security analysts': ['analystes en sécurité de l’information', 'Analysten für Informationssicherheit', 'analisti della sicurezza informatica'],
  'Digital transformation specialists': ['spécialistes de la transformation numérique', 'Spezialisten für digitale Transformation', 'specialisti della trasformazione digitale'],
  'Managing directors and chief executives': ['directeurs généraux et PDG', 'Geschäftsführer und CEOs', 'direttori generali e amministratori delegati'],
  'General and operations managers': ['responsables généraux et des opérations', 'Betriebs- und Bereichsleiter', 'responsabili generali e operativi'],
  'AI and machine learning specialists': ['spécialistes de l’IA et de l’apprentissage automatique', 'Spezialisten für KI und maschinelles Lernen', 'specialisti di IA e apprendimento automatico'],
  'Software testers': ['testeurs de logiciels', 'Softwaretester', 'collaudatori di software'],
  'Telemarketers': ['télévendeurs', 'Telefonverkäufer', 'addetti al telemarketing'],
  'Web developers': ['développeurs web', 'Webentwickler', 'sviluppatori web'],
};
const r = {}, D = { CH: {}, FR: {} };
for (const c of ['ch', 'fr']) for (const m of JSON.parse(fs.readFileSync(new URL(`data/metiers-ia-${c}.json`, root), 'utf8')).metiers) {
  const w = m.wef_fojr_2027; if (!w) continue;
  if (!ROLES[w.role_wef]) throw new Error('Rôle sans traduction : ' + w.role_wef);
  r[w.role_wef] = ROLES[w.role_wef];
  D[c.toUpperCase()][m.label] = [w.role_wef, w.net_growth_pct, w.scope === 'GLOBAL' ? null : w.global_net_growth_pct];
}
const js = `/* Généré par tools/build_wef_2027.mjs, ne pas modifier à la main.
   WEF, Future of Jobs Report 2027 : évolution nette des emplois 2027-2032 attendue par de grands
   employeurs. Prévision d'emploi, pas une mesure d'exposition à l'IA : n'entre dans aucun score.
   [rôle WEF, % pays ou monde, % monde si la valeur est celle du pays] */
window.WEF2027={roles:${JSON.stringify(r)},
CH:${JSON.stringify(D.CH)},
FR:${JSON.stringify(D.FR)},
texte:function(pays,metier,lang){
  var x=this[pays]&&this[pays][metier]; if(!x) return '';
  var L=['fr','de','it'].indexOf(lang), role=L<0?x[0]:this.roles[x[0]][L], p=function(v){ return (v>0?'+':v<0?'−':'')+Math.abs(v)+(lang==='en'?'%':'\\u00a0%'); }, n=x[2]!=null, ch=pays==='CH';
  if(lang==='de') return 'Beschäftigung bis 2032: '+p(x[1])+' erwarten Arbeitgeber '+(n?(ch?'in der Schweiz':'in Frankreich')+' (weltweit '+p(x[2])+')':'weltweit')+' für «'+role+'». WEF, Future of Jobs 2027. Prognose zur Beschäftigung, zählt nicht zum Score.';
  if(lang==='it') return 'Occupazione entro il 2032: '+p(x[1])+' secondo i datori di lavoro '+(n?(ch?'in Svizzera':'in Francia')+' (mondo '+p(x[2])+')':'nel mondo')+' per «'+role+'». WEF, Future of Jobs 2027. Previsione sull’occupazione, non conta nel punteggio.';
  if(lang==='en') return 'Jobs by 2032: '+p(x[1])+' expected by employers '+(n?(ch?'in Switzerland':'in France')+' (worldwide '+p(x[2])+')':'worldwide')+' for “'+role+'”. WEF, Future of Jobs 2027. An employment forecast, not counted in the score.';
  return 'Emplois d’ici 2032 : '+p(x[1])+' attendus par les employeurs '+(n?(ch?'en Suisse':'en France')+' (monde : '+p(x[2])+')':'dans le monde')+' pour le rôle « '+role+' ». WEF, Future of Jobs 2027. Prévision d’emploi, hors score.';
}};
`;
const f = new URL('wef-2027.js', root);
if (process.argv.includes('--check')) { if (fs.readFileSync(f, 'utf8') !== js) { console.error('assets/wef-2027.js n’est pas à jour : node tools/build_wef_2027.mjs'); process.exit(1); } }
else fs.writeFileSync(f, js);
console.log(Object.keys(D.CH).length + ' métiers suisses, ' + Object.keys(D.FR).length + ' métiers français');
