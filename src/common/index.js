import * as jquery from 'jquery';
window['$'] = jquery;
import './index.css';
import './../controls/rdlcData';
import {
    getRouterData
} from './../common/router';
import * as hasher from 'hasher';
//report-viewer
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/common/bold.reports.common.min';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/common/bold.reports.widgets.min';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/bold.report-viewer.min';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/localization/l10n/ej.localetexts.en-US.min.js';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/localization/l10n/ej.localetexts.fr-CA.min.js';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/localization/l10n/ej.localetexts.de-DE.min.js';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/localization/l10n/ej.localetexts.hi-IN.min.js';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/localization/l10n/ej.localetexts.es-ES.min.js';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/localization/l10n/ej.localetexts.nl-NL.min.js';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/localization/l10n/ej.localetexts.ko-KR.min.js';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/localization/l10n/ej.localetexts.he-IL.min.js';
import '@boldreports/javascript-reporting-controls/Scripts/v2.0/localization/l10n/ej.localetexts.ru-RU.min.js';



//barcode
import '../../build/templates/extensions/report-item-extensions/barcode.reportitem.css';
import { EJBarcode } from '../../build/templates/extensions/report-item-extensions/barcode.reportitem';
import { EJQRBarcode } from '../../build/templates/extensions/report-item-extensions/qrbarcode.reportitem';

//Document
import '../../build/templates/extensions/report-item-extensions/document.reportitem.css';
import { EJPdfDocument } from '../../build/templates/extensions/report-item-extensions/pdfdocument.reportitem';
import { EJHtmlDocument } from '../../build/templates/extensions/report-item-extensions/htmldocument.reportitem';

//signature
import '../../build/templates/extensions/report-item-extensions/signature.reportitem.css';
import '../../build/templates/extensions/report-item-extensions/signature.dialog.css';
import { EJSignature } from '../../build/templates/extensions/report-item-extensions/signature.reportitem';
import { SignatureDialog } from '../../build/templates/extensions/report-item-extensions/signature.dialog';

//shape
import '../../build/templates/extensions/report-item-extensions/shape.reportitem.css';
import { EJShape } from '../../build/templates/extensions/report-item-extensions/shape.reportitem';

//PDF signature
import '../../build/templates/extensions/report-item-extensions/pdf.signature.reportitem.css';
import { EJPDFSignature } from '../../build/templates/extensions/report-item-extensions/pdf.signature.reportitem';

// Shared sample-browser shell (header + sidebar Home + scrollbar): must be the last stylesheet
import './brs-shell.css';

let barcode = 'EJBarcode';
let qrBarcode = 'EJQRBarcode';
window[barcode] = EJBarcode;
window[qrBarcode] = EJQRBarcode;

let signature = 'EJSignature';
let signatureDialog = 'SignatureDialog';
window[signature] = EJSignature;
window[signatureDialog] = SignatureDialog;

let shape = 'EJShape';
window[shape] = EJShape;

let pdfDocument = 'EJPdfDocument';
let htmlDocument = 'EJHtmlDocument';
window[pdfDocument] = EJPdfDocument;
window[htmlDocument] = EJHtmlDocument;

let pdfSignature = 'EJPDFSignature';
window[pdfSignature] = EJPDFSignature;


//globals
import './../controls/globals';

import 'bootstrap';
import {
    Header
} from './header/header';
import {
    Sidebar
} from './sidebar/sidebar';
import {
    MainContent
} from './main-content/main-content';
import Prism from 'prismjs';
import samplesData from '../controls/samples.json';
import {
    routerInit
} from './router';
let header, sidebar, maincontent;
import './tracking';

document.addEventListener('DOMContentLoaded', onDOMContentLoaded, false);

async function onDOMContentLoaded() {
    header = new Header(document.getElementsByTagName('ej-header')[0]);
    sidebar = new Sidebar(document.getElementsByTagName('ej-sidebar')[0]);
    maincontent = new MainContent(document.getElementsByTagName('ej-main-content')[0]);
    await header.init();
    await sidebar.init();
    await maincontent.init();
    routerInit();
}

export function onInit() {
    document.querySelector(".splash").classList.add('e-hidden');
    document.querySelector('.ej-body.e-hidden').classList.remove('e-hidden');
    document.querySelector('.mobile-overlay').addEventListener('click', onMobileOverlayClick.bind(this));
    updateTab();
    document.querySelector('.mobile-overlay').classList.add('e-hidden');
    document.querySelector('.ej-overlay').classList.add('e-hidden');
    window.addEventListener('resize', () => {
        onResize();
    });
}
export function updateData(sampleData) {
    tocSelection(sampleData);
    updateSampleDetails(sampleData);
    loadTabContent(sampleData);
    updateMetaData(sampleData);
    setReportsHeight();
}

function onResize() {
    setReportsHeight();
    updateTab();
    updateMobileOverlay();
}

function tocSelection(sampleData) {
    let samples = samplesData.samples;
    let ele = document.querySelectorAll('.ej-sb-toc-card')[samples.indexOf(sampleData)];
    let previousSelected = document.querySelector('.toc-selected');
    if (previousSelected) {
        previousSelected.classList.remove('toc-selected')
    }
    ele.classList.add('toc-selected');
    ele.focus();
}


let renderId = 0;

async function loadTabContent(sampleData) {
    const currentRenderId = ++renderId;
    maincontent.showTab('#demo');
    $('#childtTab li:first-child a').tab('show');
    let childaTab = document.getElementById("childTabContainer");
    let descriptionElement = document.getElementById("ej-description");
    let demo = document.getElementsByTagName("ej-sample")[0];
    let fileName = sampleData.routerPath ? sampleData.routerPath : sampleData.basePath;
    let reportRouterPath = sampleData.routerPath ? sampleData.routerPath : sampleData.basePath;
    let html = await fetchFile(`src/controls/${reportRouterPath}/${fileName}.html`);
    let js = await fetchFile(`src/controls/${reportRouterPath}/${fileName}.js`);
    if (currentRenderId !== renderId) {
        // A newer navigation started while this sample was loading; let only the latest one render.
        return;
    }
    let description = new DOMParser().parseFromString(html, 'text/html').getElementById("description");
    html = getStringWithOutDescription(html, /(\'|\")description/g);
    demo.innerHTML = html;
    eval(js);
    childaTab.getElementsByClassName('html-header')[0].textContent = `${fileName}.html`;
    childaTab.getElementsByClassName('js-header')[0].textContent = `${fileName}.js`;
    childaTab.getElementsByClassName('html-content')[0].innerHTML = Prism.highlight(html, Prism.languages.html);
    childaTab.getElementsByClassName('js-content')[0].innerHTML = Prism.highlight(js, Prism.languages.js);
    descriptionElement.innerHTML = '';
    descriptionElement.appendChild(description);
}

async function fetchFile(path) {
    let response = await fetch(path);
    let data = await response.text();
    return data;
}

function setInnerText(selector, text) {
    document.querySelector(selector).innerText = text;
}
function updateSampleDetails(sampleData) {
    let banner = samplesData.banner;
    setInnerText('.ej-main-body-content .brs-sample-title', sampleData.sampleName);
    setInnerText('.ej-main-body-content .brs-sample-desc', sampleData.metaData.description);
    maincontent.updateNewTabLink(sampleData);

    //Banner
    setInnerText('.ej-main-body-content .banner-title', banner.text);
    setInnerText('.ej-main-body-content .cnt-text-1', banner.features[0]);
    setInnerText('.ej-main-body-content .cnt-text-2', banner.features[1]);
    setInnerText('.ej-main-body-content .cnt-text-3', banner.features[2]);
}


function getStringWithOutDescription(code, descRegex) {
    const lines = code.split('\n');
    let desStartLine = null;
    let desEndLine = null;
    let desInsideDivCnt = 0;
    for (let i = 0; i < lines.length; i++) {
        const curLine = lines[i];
        if (desStartLine) {
            if (/<div/g.test(curLine)) {
                desInsideDivCnt = desInsideDivCnt + 1;
            }
            if (desInsideDivCnt && /<\/div>/g.test(curLine)) {
                desInsideDivCnt = desInsideDivCnt - 1;
            } else if (!desEndLine && /<\/div>/g.test(curLine)) {
                desEndLine = i + 1;
            }
        }
        if (descRegex.test(curLine)) {
            desStartLine = i;
        }
    }
    if (desEndLine && desStartLine) {
        lines.splice(desStartLine, desEndLine - desStartLine);
    }
    return lines.join('\n');
}

function setReportsHeight() {
    let style = document.getElementById('reports-style');
    if (!style) {
        style = document.createElement('style');
        style.id = 'reports-style';
        document.body.appendChild(style);
    }
    style.textContent = `ej-sample{
      display: block;
      overflow: hidden;
      min-height: 600px;
    }
    #container{
        height: auto !important;
        width: 100% !important;
    }`;
}

function updateMobileOverlay() {
    let mobileOverlay = document.querySelector('.mobile-overlay');
    let mobileSideBar = document.querySelector('ej-sidebar');
    if (!window.matchMedia('(max-width:550px)').matches) {
        mobileSideBar.classList.remove('ej-toc-mobile-slide-left');
        mobileOverlay.classList.add('e-hidden');
    }
}

function onMobileOverlayClick() {
    header.onHamBurgerClick();
}

function updateMetaData(sampleData) {
    let title = sampleData.metaData.title;
    if (!title) {
        title = sampleData.sampleName;
    }
    title = `${title} | JavaScript Report Viewer`;
    if (title.length < 45) {
        title = `${title} | Bold Reports`;
    }
    document.title = title;
    document.querySelector('meta[name="title"]').setAttribute('content', title);
    document.querySelector('meta[name="description"]').setAttribute('content', sampleData.metaData.description);
}

function updateTab() {
    let sourceTab = document.querySelector('.brs-tab[data-tab-target="#source"]');
    //let descTab = document.querySelector('.ej-nav-item.desc-tab');
    if (window.matchMedia('(max-width:850px)').matches) {
        maincontent.showTab('#demo');
        sourceTab.hidden = true;
        //descTab.classList.add('e-hidden');
    } else {
        if (sourceTab.hidden) {
            sourceTab.hidden = false;
            //descTab.classList.remove('e-hidden');
        }
    }
}

window.addEventListener('beforeunload', () => {
    if (window.Globals.DESTROY_REPORT) {
        destroyReportControls();
    } else {
        window.Globals.DESTROY_REPORT = true;
    }
});

function destroyReportControls() {
    const reportViewerElement = document.querySelector('.e-reportviewer.e-js');
    if (reportViewerElement) { $(reportViewerElement).data('boldReportViewer')._ajaxCallMethod("ClearCache", "_clearCurrentServerCache", false); }
}
