const countries = [
  { name: '🇮🇳 India', gdp: 3.96, perCapita: 2702.5, growth: 7.6, unemployment: 4.2 },
  { name: '🇨🇳 China', gdp: 19.50, perCapita: 13862, growth: 5.0, unemployment: 4.6 },
  { name: '🇺🇸 United States', gdp: 30.77, perCapita: 90026.5, growth: 2.2, unemployment: 4.2 },
  { name: '🇩🇪 Germany', gdp: 5.05, perCapita: 60496.4, growth: 0.2, unemployment: 3.7 }
];
const metrics = {
  gdp: { title: 'GDP · current US dollars', unit: 'US$ trillion', format: v => '$' + v.toFixed(2) + 'T' },
  perCapita: { title: 'GDP per capita · current US dollars', unit: 'US$ per person', format: v => '$' + Math.round(v).toLocaleString('en-US') },
  growth: { title: 'GDP growth · annual', unit: 'Percent', format: v => v.toFixed(1) + '%' },
  unemployment: { title: 'Unemployment · modelled ILO estimate', unit: 'Percent of labour force', format: v => v.toFixed(1) + '%' }
};
let currentMetric = 'gdp';
function renderChart(metric) {
  currentMetric = metric;
  const config = metrics[metric];
  document.getElementById('chartTitle').textContent = config.title;
  document.getElementById('chartUnit').textContent = config.unit;
  const max = Math.max(...countries.map(c => c[metric]));
  document.getElementById('countryChart').innerHTML = countries.map(c => {
    const width = Math.max(2, (c[metric] / max) * 100);
    return `<div class="bar-row"><span class="bar-country">${c.name}</span><div class="bar-track" role="img" aria-label="${c.name}: ${config.format(c[metric])}"><div class="bar-fill" style="--bar-width:${width}%"></div></div><span class="bar-value">${config.format(c[metric])}</span></div>`;
  }).join('');
}
document.querySelectorAll('.metric-btn').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.metric-btn').forEach(b => b.classList.toggle('active', b === button));
  renderChart(button.dataset.metric);
}));
renderChart('gdp');

const challengeInfo = {
  informal: { num: 'CHALLENGE 01', title: 'Informal employment', summary: 'Work without adequate formal arrangements can leave people exposed when they become sick, lose income or face unsafe conditions.', why: 'Barriers to formal business registration, limited enforcement, low productivity and a shortage of secure jobs.', who: 'Workers in casual, domestic, street-vending, agricultural and other informal roles.', response: 'Simplify formal registration, extend social protection, strengthen labour inspection and make it easier for small businesses to comply.' },
  youth: { num: 'CHALLENGE 02', title: 'Youth unemployment', summary: 'Young people can struggle to move from education into decent work, especially when employers need experience or skills that new entrants have not yet had the chance to build.', why: 'Skills mismatch, limited work experience, weak job creation, unequal access to networks and economic slowdowns.', who: 'Young jobseekers, especially young women and people facing barriers to education, transport or digital access.', response: 'Expand apprenticeships, career guidance, vocational pathways, paid internships and accessible digital and technical training.' },
  safety: { num: 'CHALLENGE 03', title: 'Unsafe and unfair work', summary: 'A job is not truly decent if people face preventable danger, discrimination, wage theft or pressure to work in unsafe conditions.', why: 'Weak enforcement, opaque supply chains, poor building standards, lack of worker representation and pressure to cut costs.', who: 'Workers in high-risk sectors such as construction, manufacturing, agriculture, mining and informal work.', response: 'Enforce occupational safety standards, make inspections transparent, protect worker voice and ensure accessible reporting and compensation.' },
  green: { num: 'CHALLENGE 04', title: 'Unsustainable growth', summary: 'Economic activity can raise incomes while also degrading the environment on which communities, businesses and livelihoods depend.', why: 'Pollution-intensive production, fossil-fuel dependence, resource waste and limited investment in clean infrastructure.', who: 'Communities near pollution, climate-exposed workers, farmers, fishers and future generations.', response: 'Invest in renewable energy, public transport, resource efficiency and worker retraining so the transition creates inclusive decent jobs.' }
};
function showChallenge(key) {
  const d = challengeInfo[key];
  document.getElementById('challengeDetail').innerHTML = `<div class="challenge-number">${d.num}</div><h3>${d.title}</h3><p class="challenge-summary">${d.summary}</p><div class="detail-columns"><div><span>WHY IT HAPPENS</span><p>${d.why}</p></div><div><span>WHO IS AFFECTED</span><p>${d.who}</p></div></div><div class="response-box"><b>Possible responses</b><p>${d.response}</p></div>`;
  document.querySelectorAll('.challenge-tab').forEach(b => { const active = b.dataset.challenge === key; b.classList.toggle('active', active); b.setAttribute('aria-selected', String(active)); });
}
document.querySelectorAll('.challenge-tab').forEach(b => b.addEventListener('click', () => showChallenge(b.dataset.challenge)));

document.querySelectorAll('.case-expand').forEach(button => button.addEventListener('click', () => {
  const panel = document.getElementById('case-' + button.dataset.case);
  const open = panel.classList.toggle('open');
  button.innerHTML = open ? 'Close case analysis <span>−</span>' : 'Open case analysis <span>↗</span>';
}));

const sliders = [...document.querySelectorAll('input[data-policy]')];
const defaults = { education: 30, business: 25, safety: 25, green: 20 };
function updateSimulator(changedInput = null) {
  let total = sliders.reduce((sum, s) => sum + Number(s.value), 0);
  if (changedInput && total > 100) {
    let excess = total - 100;
    // Keep the user's selected slider value; reduce the other allocations in a predictable order.
    for (const input of sliders) {
      if (input === changedInput || excess <= 0) continue;
      const reduction = Math.min(Number(input.value), excess);
      input.value = Number(input.value) - reduction;
      excess -= reduction;
    }
    total = sliders.reduce((sum, s) => sum + Number(s.value), 0);
  }
  sliders.forEach(s => document.getElementById('val-' + s.dataset.policy).textContent = s.value);
  document.getElementById('creditTotal').textContent = total;
  document.getElementById('creditTrack').style.width = Math.min(total, 100) + '%';
  const feedback = document.getElementById('simFeedback');
  if (total < 100) feedback.textContent = `You have ${100 - total} credits unallocated. Decide where they could have the greatest public benefit.`;
  else {
    const vals = Object.fromEntries(sliders.map(s => [s.dataset.policy, Number(s.value)]));
    const highest = Object.entries(vals).sort((a,b) => b[1] - a[1])[0];
    const lowest = Object.entries(vals).sort((a,b) => a[1] - b[1])[0];
    const names = {education:'education and skills',business:'small businesses',safety:'worker protection',green:'green industries'};
    feedback.textContent = `Your largest priority is ${names[highest[0]]} (${highest[1]} credits). Your smallest is ${names[lowest[0]]} (${lowest[1]}). Ask: which groups benefit most, and which risks may be underfunded?`;
  }
}
sliders.forEach(s => s.addEventListener('input', () => updateSimulator(s)));
document.getElementById('resetSim').addEventListener('click', () => { sliders.forEach(s => s.value = defaults[s.dataset.policy]); updateSimulator(); });
updateSimulator();

const voteKey = 'geo8-demo-vote';
function getSavedVote() { try { return localStorage.getItem(voteKey); } catch (_) { return null; } }
function saveVote(value) { try { localStorage.setItem(voteKey, value); } catch (_) { document.getElementById('voteMessage').textContent = 'Your browser blocks local storage for this file. The live demo poll can instead use a moderated Google Form or Slido.'; } }
function clearSavedVote() { try { localStorage.removeItem(voteKey); } catch (_) {} }
const voteNames = {yes:'YES — prioritise fair pay',balanced:'IT DEPENDS — combine wages with support',no:'NO — prioritise business flexibility'};
function showVote() {
  const selected = getSavedVote();
  const message = document.getElementById('voteMessage');
  document.querySelectorAll('[data-vote]').forEach(b => b.classList.toggle('selected', b.dataset.vote === selected));
  message.textContent = selected ? `Your browser's demo vote: ${voteNames[selected]}. This is not a representative survey.` : 'Cast a vote to reveal the classroom poll.';
}
document.querySelectorAll('[data-vote]').forEach(b => b.addEventListener('click', () => { saveVote(b.dataset.vote); showVote(); }));
document.getElementById('resetVote').addEventListener('click', () => { clearSavedVote(); showVote(); });
showVote();

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => { const open = mainNav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.textContent = open ? '×' : '☰'; });
mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); menuToggle.textContent='☰'; }));
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...mainNav.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id)); } }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => observer.observe(section));
}
