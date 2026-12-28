// Both articles remain readable when JavaScript is disabled.
function showArticle() {
  const target = document.getElementById(location.hash.slice(1));
  const article = target?.closest('article[lang]') || document.getElementById('fa');
  const english = article.lang === 'en';
  document.documentElement.lang = article.lang;
  document.documentElement.dir = article.dir;
  for (const item of document.querySelectorAll('article[lang]')) item.hidden = item !== article;
  for (const link of document.querySelectorAll('header a[hreflang]')) link.hidden = link.hreflang === article.lang;
  for (const link of document.querySelectorAll('a[href^="../"][href$="#work"]')) {
    link.setAttribute('href', english ? '../?lang=en#work' : '../#work');
  }
  for (const node of document.querySelectorAll('[data-en]')) {
    node.dataset.fa ??= node.textContent;
    node.textContent = english ? node.dataset.en : node.dataset.fa;
  }
  if (target === article) window.scrollTo(0, 0);
  else if (target) target.scrollIntoView();
}

window.addEventListener('hashchange', showArticle);
showArticle();
