// content.js
// Hides the "People You May Know" section on Facebook.
(function () {
  // Lowercase titles to hide. Add translations here if your Facebook isn't in English.
  const TARGET_TITLES = new Set([
    'people you may know',
  ]);

  // Climb from a heading to the nearest ancestor with an inline border-radius (the card).
  function findCard(el) {
    let node = el.parentElement;
    let depth = 0;
    while (node && node !== document.body && depth < 25) {
      const style = node.getAttribute('style') || '';
      if (/border-radius/i.test(style)) {
        // Hide the wrapper too if the card is its only child (avoids leftover spacing)
        const wrapper = node.parentElement;
        if (wrapper && wrapper !== document.body && wrapper.children.length === 1) {
          return wrapper;
        }
        return node;
      }
      node = node.parentElement;
      depth++;
    }
    return null;
  }

  function hideCard(el) {
    if (el.dataset.sectionChecked) return;
    el.dataset.sectionChecked = '1';
    const card = findCard(el);
    if (card) card.style.setProperty('display', 'none', 'important');
  }

  function hideSections() {
    // Headings: text directly in the h2/h3, or inside a span within it
    document.querySelectorAll('h2, h3').forEach(h => {
      if (h.dataset.sectionChecked) return;
      const text = (h.textContent || '').trim().toLowerCase();
      if (TARGET_TITLES.has(text)) hideCard(h);
    });
  }

  // Debounce: Facebook mutates the DOM constantly
  let timer = null;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(hideSections, 150);
  }

  hideSections();
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
})();
