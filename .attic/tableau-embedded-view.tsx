// @ts-ignore
import React, { useEffect, useRef } from 'react';

const TableauEmbeddedView = () => {
    const vizRef = useRef(null);

    useEffect(() => {
        const loadTableauViz = async () => {
            // Load the Tableau Embedding API script
            const script = document.createElement('script');
            script.type = 'module';
            script.src = 'https://prod-uk-a.online.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js';
            await document.body.appendChild(script);

            // Wait for the script to load and create the viz
            script.onload = () => {
                const vizElement = document.createElement('tableau-viz');
                vizElement.id = 'tableau-viz';
                // @ts-ignore
                vizElement.src = 'https://prod-uk-a.online.tableau.com/t/yanivme-99438d65e7/views/marketo-sample/EmailPerformancebyCampaign';
                vizElement.style.width = '2042px';
                vizElement.style.height = '1171px';
                vizElement.setAttribute('hide-tabs', '');
                vizElement.setAttribute('toolbar', 'bottom');

                if (vizRef.current) {
                    // @ts-ignore
                    vizRef.current.appendChild(vizElement);
                }
            };
        };

        loadTableauViz();

        // Cleanup function
        // TODO: Nedded ?
        return () => {
            const script = document.querySelector('script[src="https://prod-uk-a.online.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js"]');
            if (script) {
                document.body.removeChild(script);
            }
            if (vizRef.current) {
                // @ts-ignore
                vizRef.current.innerHTML = '';
            }
        };
    }, []);

    return <div ref={vizRef}></div>;
};

export default TableauEmbeddedView;