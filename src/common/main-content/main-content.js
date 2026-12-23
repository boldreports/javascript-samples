import {
    getRouterData
} from './../router';
import samplesData from './../../controls/samples.json';
import * as hasher from 'hasher';
import { bindLeadParamsToLink } from '../lead-params';

export class MainContent {
    constructor(element) {
        this.element = element;
    }

    async init() {
        this.element.innerHTML = await this.fetchFile('src/common/main-content/main-content.html');
        this.appendLeadParamsToFooterBanner();
        this.element.querySelector('[data-sample-nav="prev"]').addEventListener('click', this.onTabPrev.bind(this));
        this.element.querySelector('[data-sample-nav="next"]').addEventListener('click', this.onTabNext.bind(this));
        this.element.querySelectorAll('.brs-tab[data-tab-target]').forEach((tab) => {
            tab.addEventListener('click', () => this.showTab(tab.getAttribute('data-tab-target')));
        });
        this.element.getElementsByClassName('ej-lp-footer-copyright')[0].textContent = `Copyright © 2001 - ${samplesData.copyrightYear} Syncfusion Inc.`;
    }

    appendLeadParamsToFooterBanner() {
        const link = this.element.querySelector('#footer-banner a.banner-cta');
        bindLeadParamsToLink(link);
    }

    async fetchFile(path) {
        let response = await fetch(path);
        let data = await response.text();
        return data;
    }

    togglePopup() {
        let overlay = document.querySelector('.ej-overlay');
        overlay.classList.remove('e-hidden');
        setTimeout(() => {
            overlay.classList.add('e-hidden');
        });
    }

    resizeReportViewer() {
        const reportViewerElement = document.querySelector('.e-reportviewer.e-js');
        if (reportViewerElement) $(reportViewerElement).trigger('resize');
    }

    showTab(target) {
        let wasActive = false;
        this.element.querySelectorAll('.brs-tab[data-tab-target]').forEach((tab) => {
            const isActive = tab.getAttribute('data-tab-target') === target;
            if (isActive) {
                wasActive = tab.classList.contains('is-active');
            }
            tab.classList.toggle('is-active', isActive);
            tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        this.element.querySelectorAll('#parentTabContent > .tab-pane').forEach((pane) => {
            const isActive = '#' + pane.id === target;
            pane.classList.toggle('active', isActive);
            pane.classList.toggle('show', isActive);
        });
        if (target === '#demo' && !wasActive) {
            this.resizeReportViewer();
        }
    }

    updateNewTabLink(sampleData) {
        const reportPath = sampleData.routerPath ? (sampleData.basePath + '/' + sampleData.routerPath) : sampleData.basePath;
        this.element.querySelector('[data-sample-nav="new"]').setAttribute('href', `${location.href.split('#')[0]}${reportPath}/preview/`);
    }

    onTabPrev() {
        this.togglePopup();
        let samples = samplesData.samples;
        const curRouterData = this.getCurRouterData();
        const curRouterIndex = curRouterData.curIndex;
        const sampleData = curRouterData.isFirst ? samples[samples.length - 1] : samples[curRouterIndex - 1];
        const reportPath = sampleData.routerPath ? (sampleData.basePath + '/' + sampleData.routerPath) : sampleData.basePath;
        hasher.setHash(reportPath + "/");
    }

    onTabNext() {
        this.togglePopup();
        let samples = samplesData.samples;
        const curRouterData = this.getCurRouterData();
        const curRouterIndex = curRouterData.curIndex;
        const sampleData = curRouterData.isLast ? samples[0] : samples[curRouterIndex + 1];
        const reportPath = sampleData.routerPath ? (sampleData.basePath + '/' + sampleData.routerPath) : sampleData.basePath;
        hasher.setHash(reportPath + "/");
    }

    getCurRouterData() {
        const curData = {
            curIndex: undefined,
            isFirst: undefined,
            isLast: undefined
        };
        let samples = samplesData.samples;
        let routerData = getRouterData(hasher.getHash());
        samples.some((sample, index) => {
            if (sample.routerPath === routerData.reportRouterPath && sample.basePath === routerData.reportBasePath) {
                curData.curIndex = index;
                return true;
            } else {
                return false;
            }
        });
        curData.isFirst = curData.curIndex === 0 ? true : false;
        curData.isLast = curData.curIndex === (samples.length - 1) ? true : false;
        return curData;
    }
}