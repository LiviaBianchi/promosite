(() => {
  const STORES = {
    amazon: { name: 'Amazon', cta: 'Ver na Amazon' },
    mercadolivre: { name: 'Mercado Livre', logo: '/assets/mercadolivre-logo.webp', cta: 'Ver no Mercado Livre' },
    shopee: { name: 'Shopee', logo: '/assets/shopee-logo.webp', cta: 'Ver na Shopee' },
  };
  const SAFE_URL = /^https:\/\/(www\.)?(amazon\.com\.br|amzn\.to|link\.amazon|a\.co|meli\.la|mercadolivre\.com\.br|s\.shopee\.com\.br|shopee\.com\.br)\//;
  const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const brl = (value) => 'R$ ' + value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const stamp = (iso) => new Date(iso).toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit',
  }).replace(', ', ' às ');
  const offOf = (item) => {
    if (item.discountPct) return Math.round(item.discountPct);
    return item.priceFrom > item.priceTo ? Math.round((1 - item.priceTo / item.priceFrom) * 100) : 0;
  };

  const track = document.getElementById('track');
  const finds = document.getElementById('finds');
  if (!track || !finds) return;

  fetch('/ofertas.json', { cache: 'no-cache' })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.items)) return;
      const deals = data.items.filter((item) => STORES[item.store] && SAFE_URL.test(item.url || '') && /^https:\/\//.test(item.image || '') && item.priceTo > 0);
      if (!deals.length) return;

      const roll = deals
        .filter((item) => offOf(item) > 0 && item.store !== 'amazon')
        .slice(0, 14)
        .map((item) => {
          const off = offOf(item);
          return `<div class="deal"><span class="off">▼ ${off}%</span><span><span class="t">${esc(item.title)}</span><span class="p">${item.priceFrom > item.priceTo ? `<s>${brl(item.priceFrom)}</s>` : ''}<b>${brl(item.priceTo)}</b></span></span></div>`;
        })
        .join('');

      if (roll) {
        track.innerHTML = `<div class="track-group">${roll}</div><div class="track-group" aria-hidden="true">${roll}</div>`;
      } else {
        track.closest('.ticker').hidden = true;
      }

      finds.innerHTML = deals.slice(0, 30).map((item) => {
        const store = STORES[item.store];
        const off = offOf(item);
        const oldPrice = item.priceFrom > item.priceTo ? `<s>${brl(item.priceFrom)}</s>` : '';
        const save = item.priceFrom > item.priceTo ? `<span class="save">Economize ${brl(item.priceFrom - item.priceTo)}</span>` : '';
        const when = item.store === 'amazon' && item.at ? `<em class="when">Preço em ${stamp(item.at)}</em>` : '';
        const shop = store.logo
          ? `<span class="shop"><img src="${store.logo}" alt="${store.name}" loading="lazy"></span>`
          : `<span class="shop shop--txt">${store.name}</span>`;
        return `<a class="find" data-cta="oferta_${item.store}" href="${esc(item.url)}" target="_blank" rel="noopener sponsored nofollow">
          <span class="pic"><img src="${esc(item.image)}" alt="" loading="lazy" referrerpolicy="no-referrer">${off > 0 ? `<span class="off">-${off}%</span>` : ''}${shop}</span>
          <span class="body"><span class="t">${esc(item.title)}</span><span class="p">${oldPrice}<b>${brl(item.priceTo)}</b>${when}</span>${save}<span class="cta">${store.cta} →</span></span>
        </a>`;
      }).join('');

      if (data.updatedAt) document.getElementById('finds-at').textContent = 'atualizado ' + stamp(data.updatedAt);
      document.getElementById('achados').hidden = false;
    })
    .catch(() => {});
})();
