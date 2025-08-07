// @ts-ignore
import React, {useEffect, useRef} from 'react';
export default () => {
    const vizRef = useRef(null);

    // Load extenal library asynchroniously
    useEffect(() => {
        const loadTableauScript = async () => {
            if (!document.querySelector('script[src="https://prod-uk-a.online.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js"]')) {
                const script = document.createElement('script');
                script.src = 'https://prod-uk-a.online.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js';
                script.type = 'module';
                await document.body.appendChild(script);
            }
        };

        // Attept to iject CSS into the tableu iframe
        //@ts-ignore
        const injectCustomFontCSS = (iframe) => {
            if (iframe) {
                const iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
                const style = document.createElement('style');
                style.innerHTML = `
                  @font-face {
                    font-family: 'Ubuntu';
                    src: url('https://fonts.googleapis.com/css2?family=Ubuntu+Sans:ital,wght@0,100..800;1,100..800&display=swap');
                  }
                  body {
                    font-family: 'Ubuntu', sans-serif !important;
                  }
                `;
                iframeDocument.head.appendChild(style);
            }
        };


        //loadTableauScript();
        loadTableauScript().then(() => {
            console.log(' >> loadTableauScript');
            const iframeElement = document.getElementById('tableau-viz');
            if (iframeElement) {
                console.log(' >> iframeElement', iframeElement);
                // Use MutationObserver to detect DOM changes inside the iframe
                const observer = new MutationObserver((mutations) => {
                    for (let mutation of mutations) {
                        if (mutation.type === 'childList') {
                            injectCustomFontCSS(iframeElement);
                        }
                    }
                });

                // Start observing the iframe for DOM changes
                observer.observe(iframeElement, {childList: true, subtree: true});
            }
        });


        return () => {
            // Cleanup if needed
        };
    }, []);

    return (
        <>
            <h4>Tableau Embedded View</h4>
            {/*@ts-ignore*/}
            <tableau-viz
                id="tableau-viz"
                src="https://prod-uk-a.online.tableau.com/t/yanivme-99438d65e7/views/marketo-sample/EmailPerformancebyCampaign"
                width="2042"
                height="1171"
                hide-tabs
                toolbar="bottom"
                ref={vizRef}
            />
        </>
    );
};

