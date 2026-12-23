import { bindLeadParamsToLink } from '../lead-params';
import { applyFrameworkLinks } from '../framework-links';

export class Header {
    constructor(element) {
        this.element = element;
    }

    async init() {
        this.element.innerHTML = await this.fetchFile('src/common/header/header.html');
        this.applyFrameworkPillLinks();
        this.appendLeadParamsToTryItFree();
        this.element.getElementsByClassName('brs-hamburger')[0].addEventListener('click', this.onHamBurgerClick.bind(this));
    }
    async fetchFile(path) {
        let response = await fetch(path);
        let data = await response.text();
        return data;
    }

    applyFrameworkPillLinks() {
        applyFrameworkLinks(this.element);
        window.addEventListener('hashchange', () => applyFrameworkLinks(this.element));
    }

    appendLeadParamsToTryItFree() {
        const link = this.element.querySelector('a.brs-btn-primary');
        bindLeadParamsToLink(link);
    }

    onHamBurgerClick() {
        if (window.matchMedia('(max-width:550px)').matches) {
            let mobileOverlay = document.querySelector('.mobile-overlay');
            let mobileSideBar = document.querySelector('ej-sidebar');
            if (mobileSideBar.classList.contains('ej-toc-mobile-slide-left')) {
                mobileSideBar.classList.remove('ej-toc-mobile-slide-left');
                mobileOverlay.classList.add('e-hidden');
            } else {
                mobileSideBar.classList.add('ej-toc-mobile-slide-left');
                mobileOverlay.classList.remove('e-hidden');
            }
        } else {
            let desktopSidebar = document.querySelector('.ej-main-parent-content');
            let classFn = desktopSidebar.classList.contains('ej-toc-slide-left') ? 'remove' : 'add';
            desktopSidebar.classList[classFn]('ej-toc-slide-left');
        }
    }
}