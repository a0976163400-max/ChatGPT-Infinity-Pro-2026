// ==UserScript==
// @name         ChatGPT Infinity Pro 2026
// @namespace    https://github.com/a0976163400-max
// @version      1.0.0
// @description  Modern ChatGPT Userscript
// @author       a0976163400-max
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @grant        GM_addStyle
// @run-at       document-end
// ==/UserScript==

(() => {
    "use strict";

    const APP = {
        name: "ChatGPT Infinity Pro 2026",
        version: "1.0.0"
    };

    console.log(`${APP.name} v${APP.version} Loaded`);

    function waitForPage() {
        const timer = setInterval(() => {

            if (document.body) {
                clearInterval(timer);
                initialize();
            }

        }, 500);
    }

    function initialize() {

        console.log("Initialize...");

        createButton();

    }

    function createButton() {

        if (document.getElementById("cgpt-pro-button"))
            return;

        const btn = document.createElement("button");

        btn.id = "cgpt-pro-button";

        btn.textContent = "∞";

        Object.assign(btn.style, {
            position: "fixed",
            right: "20px",
            bottom: "20px",
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            fontSize: "28px",
            zIndex: "999999",
            background: "#10a37f",
            color: "#fff",
            boxShadow: "0 4px 16px rgba(0,0,0,.25)"
        });

        btn.onclick = () => {

            alert(APP.name + "\n\nVersion " + APP.version);

        };

        document.body.appendChild(btn);

    }

    waitForPage();

})();
