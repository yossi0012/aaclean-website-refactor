/* === layout-bootstrap v1 — ensure header spacer exists (no duplicates) === */
(() => {
    const d = document;
    if (d.documentElement.dataset.layoutBoot === '1') return;
    d.documentElement.dataset.layoutBoot = '1';

    const header = d.querySelector('.header');
    if (!header) return;

    const next = header.nextElementSibling;
    if (!next || !next.classList || !next.classList.contains('header-spacer')) {
        const spacer = d.createElement('div');
        spacer.className = 'header-spacer';
        header.parentNode.insertBefore(spacer, header.nextSibling);
    }
})();
/* === /layout-bootstrap v1 === */
