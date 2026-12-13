/* Phizixness search — fully client-side, no third-party service.
   Add a new article = add one entry to this index. */
const PHIZIXNESS_INDEX = [
  {title:"Entire Cosmology Explained in Brief", category:"Cosmology", date:"12 Dec",
   img:"https://istiakerik.github.io/phizixness/images/cosmologyy.webp", url:"entire-cosmology-explained.html",
   text:"cosmology universe big bang expansion dark matter dark energy astrophysics stars galaxies"},
  {title:"What is Higgs Field? Higgs Boson in Brief", category:"Particle Physics", date:"28 Nov",
   img:"https://istiakerik.github.io/phizixness/images/higgs.webp", url:"higgs-field-higgs-boson.html",
   text:"higgs field boson particle physics standard model mass quantum"},
  {title:"Bernoulli's Principle Explained: How Planes Fly", category:"Aviation", date:"15 Nov",
   img:"https://istiakerik.github.io/phizixness/images/Bernoulli.webp", url:"bernoullis-principle-how-planes-fly.html",
   text:"bernoulli principle planes fly lift pressure fluid aviation engineering flight"},
  {title:"Answering FAQs on 'Photons'", category:"Quantum", date:"8 Jul",
   img:"https://istiakerik.github.io/phizixness/images/photon.webp", url:"everything-about-photons.html",
   text:"photon light quantum mechanics wave particle duality energy"},
];
function phizixnessSearch(q){
  q = (q||'').trim().toLowerCase();
  if(!q) return PHIZIXNESS_INDEX;
  const words = q.split(/\s+/);
  return PHIZIXNESS_INDEX
    .map(a => {
      const hay = (a.title+' '+a.category+' '+a.text).toLowerCase();
      let score = 0;
      for(const w of words){
        if(a.title.toLowerCase().includes(w)) score += 3;
        else if(a.category.toLowerCase().includes(w)) score += 2;
        else if(hay.includes(w)) score += 1;
        else return null;
      }
      return {a, score};
    })
    .filter(Boolean)
    .sort((x,y)=>y.score-x.score)
    .map(x=>x.a);
}
function phizixnessCard(a){
  return `<article class="card"><a class="thumb" href="${a.url}">
    <img src="${a.img}" alt="${a.title}" loading="lazy">
    <span class="thumb-caption"><span class="cap-kicker">${a.category}</span>
    <span class="cap-title">${a.title}</span></span>
    <span class="meta-bar"><span class="who"><span class="avatar">E</span><span>Erik</span></span>
    <span class="when"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${a.date}</span></span>
  </a></article>`;
}
(function(){
  const grid = document.getElementById('search-results');
  if(!grid) return;
  const input = document.getElementById('search-page-input');
  const count = document.getElementById('search-count');
  const heading = document.getElementById('search-heading');
  const initial = new URLSearchParams(location.search).get('q') || '';
  if(input) input.value = initial;
  function render(q){
    const results = phizixnessSearch(q);
    grid.innerHTML = results.map(phizixnessCard).join('');
    if(heading) heading.textContent = q.trim() ? `Results for “${q.trim()}”` : 'Search Phizixness';
    if(count) count.textContent = results.length
      ? `${results.length} article${results.length===1?'':'s'} found`
      : 'Nothing found — try “photon”, “cosmology”, “higgs” or “planes”.';
  }
  render(initial);
  if(input) input.addEventListener('input', () => render(input.value));
})();
