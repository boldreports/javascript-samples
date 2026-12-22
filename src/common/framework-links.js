const FRAMEWORK_PREFIX = {
    '': 'aspnet-core/',
    blazor: 'blazor/',
    angular: 'angular/#/',
    react: 'react/#/',
    javascript: 'javascript/#/'
};

// Landing page of a framework (old behaviour, kept as the fallback).
export function getHref(slug, loc = window.location) {
    const isLocal = !loc.hostname.toLowerCase().includes('boldreports.com');
    return isLocal
        ? (slug === '' ? '/' : '/' + slug + '.html')
        : (slug === '' ? '/home/' : '/home/' + slug + '.html');
}

// Same report page in another framework when hosted; otherwise the landing page.
export function computeFrameworkHref(slug, loc = window.location) {
    const hosted = loc.hostname.toLowerCase().includes('boldreports.com') ||
        /^\/(aspnet-core|blazor|angular|react|javascript)(\/|$)/i.test(loc.pathname);
    const source = (loc.hash || '').replace(/^#\/?/, '') + ' ' + loc.pathname + (loc.search || '');
    const match = source.match(/(report-viewer|report-designer|report-writer)(\/[^?#\s]*)?(\?[^#\s]*)?/);
    if (!hosted || !match) {
        return getHref(slug, loc);
    }
    const path = (match[1] + (match[2] || '')).replace(/\/+$/, '') + '/';
    const query = match[3] || '';
    if (path.indexOf('report-writer') === 0 && ['angular', 'react', 'javascript'].indexOf(slug) !== -1) {
        return getHref(slug, loc);
    }
    // JavaScript serves its report designer as a separate page, not a #/ route.
    if (slug === 'javascript' && path.indexOf('report-designer') === 0) {
        return '/javascript/' + path + query;
    }
    return '/' + FRAMEWORK_PREFIX[slug] + path + query;
}

// Sets the href of every framework pill under root. The active pill gets no href: the sidebar Home already links to this framework's landing page.
export function applyFrameworkLinks(root = document) {
    root.querySelectorAll('a.brs-nav-link[data-fw-slug]').forEach((pill) => {
        const slug = pill.getAttribute('data-fw-slug') || '';
        if (pill.classList.contains('is-active')) {
            pill.removeAttribute('href');
            return;
        }
        pill.setAttribute('href', computeFrameworkHref(slug));
    });
}
