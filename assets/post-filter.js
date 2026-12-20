const filters = document.querySelector('.post-filters');
const cards = document.querySelectorAll('.post-feed .post-card');
const empty = document.querySelector('.post-feed p');
filters.hidden = false;
filters.addEventListener('click', event => {
    const filter = event.target.closest('button');
    if (!filter) return;
    const kind = filter.textContent.trim();
    for (const button of filters.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button === filter));
    }
    let count = 0;
    for (const card of cards) {
        card.hidden = kind !== 'すべて' && card.dataset.kind !== kind;
        if (!card.hidden) count++;
    }
    empty.hidden = count > 0;
});
