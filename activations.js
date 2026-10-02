// ── Brand activations ────────────────────────────────────────
// Add a new activation by adding an object to this array.
// Images live in /images/activations/ as <name>-1600 / <name>-800,
// each in .webp and .jpg. The first image is the card's hero.
const ACTIVATIONS = [
    {
        client: 'Aara',
        title: 'Aara × Crunch Fitness',
        venue: 'Marietta',
        date: 'September 2026',
        blurb: 'Aara was opening its beta one neighborhood at a time and needed people to sign up in person. I set the tap cart up on the gym floor with a three-drink menu, first one on the house, and an Aara QR code on every cup.',
        stats: ['81 RSVPs', '40 beta signups'],
        images: [
            {
                name: 'activation-aara-crunch-hero',
                alt: 'Bissap Spritz cups lined up on a steel tray, each with an Aara QR label.'
            },
            {
                name: 'activation-aara-crunch-sign',
                alt: 'Gym-floor sign reading “Coffee, matcha and mocktails. First one on the house.” with an arrow to the cart.'
            },
            {
                name: 'activation-aara-crunch-tap',
                alt: 'Gloved hand holding a steel pitcher under the gold tap as an amber drink pours.'
            }
        ]
    }
];

(function renderActivations() {
    const list = document.getElementById('activationsList');
    if (!list) return;

    const esc = s => String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);

    const picture = (img, sizes, cls) => `
        <picture class="${cls}">
            <source type="image/webp" sizes="${sizes}"
                srcset="/images/activations/${img.name}-800.webp 800w, /images/activations/${img.name}-1600.webp 1600w">
            <img src="/images/activations/${img.name}-1600.jpg" sizes="${sizes}"
                srcset="/images/activations/${img.name}-800.jpg 800w, /images/activations/${img.name}-1600.jpg 1600w"
                width="1600" height="900" loading="lazy" decoding="async" alt="${esc(img.alt)}">
        </picture>`;

    list.innerHTML = ACTIVATIONS.map(a => {
        const [hero, ...rest] = a.images;
        return `
        <article class="activation-card">
            ${picture(hero, '(min-width: 900px) 640px, 100vw', 'activation-hero')}
            ${rest.length ? `<div class="activation-thumbs">${rest.map(img =>
                picture(img, '(min-width: 900px) 320px, 50vw', 'activation-thumb')).join('')}</div>` : ''}
            <div class="activation-text">
                <p class="activation-meta">${esc([a.title, a.venue, a.date].join(' · '))}</p>
                <p class="activation-blurb">${esc(a.blurb)}</p>
                ${a.stats && a.stats.length ? `<p class="activation-stats">${esc(a.stats.join(' · '))}</p>` : ''}
            </div>
        </article>`;
    }).join('');
})();
