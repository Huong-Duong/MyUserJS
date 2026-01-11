// ==UserScript==
// @name         Unlock Billboard Pro weekly charts
// @namespace    https://github.com/Huong-Duong
// @version      1.0
// @description  Remove Billboard Pro payment requests and unhide the weekly charts.
// @author       Hướng Dương
// @match        *://www.billboard.com/charts/*
// @grant        none
// @license      GNU GPLv3

// ==/UserScript==

(
    function () {
        'use strict';

        const removePaywall = () => {
            let proCharts = document.querySelectorAll('div.pmc-paywall.a-article-cropped');

            proCharts.forEach(div => {
                div.classList.remove('pmc-paywall', 'a-article-cropped');
            });

            let offer = document.getElementById('piano-paywall');
            if (offer) {
                offer.remove();
            }
        };

        removePaywall();

        const observer = new MutationObserver(() => {
            removePaywall();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
)();

