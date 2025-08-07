import React, {useEffect, useState} from 'react';
import styles from './quicksight-embedded-view.module.css';

export default ( { dashboardId }: { dashboardId?: string }) => {
    const [embedUrl, setEmbedUrl] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [alreadyLoaded, setAlreadyLoaded] = useState<boolean>(false);

    // Dynamically load the QuickSight SDK script
    const loadQuickSightSDK = async () => {
        return new Promise((resolve, reject) => {
            if (document.getElementById('quicksight-sdk')) {
                resolve((window as any).QuickSightEmbedding);
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/amazon-quicksight-embedding-sdk@2.8.0/dist/quicksight-embedding-js-sdk.min.js';
            script.id = 'quicksight-sdk';
            script.onload = () => {
                resolve((window as any).QuickSightEmbedding);
            };
            script.onerror = () => {
                reject(new Error('Failed to load QuickSight SDK'));
            };
            document.body.appendChild(script);
        });
    };


    // Invoke the API Gateway endpoint
    const getEnmbedUrl = async () => {
        //const apiUrl = 'https://bexl1uj06d.execute-api.us-east-1.amazonaws.com/Prod/embedurl';
        const apiUrl = new URL('https://bexl1uj06d.execute-api.us-east-1.amazonaws.com/Prod/embedurl');
        if( dashboardId ) apiUrl.searchParams.set('dashboardId', dashboardId );

        try {
            const response = await fetch(apiUrl, {
                method: 'GET', // Change to 'POST' if required by your Lambda function
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (!response.ok) {
                throw new Error(`Error: ${response.status} ${response.statusText}`);
            }
            const data = await response.json();
            console.log('API response:');
            console.dir(data);
            setEmbedUrl(data.embedUrl); // Pretty-print JSON response
        } catch (error) {
            console.error('Error invoking API:', error);
            setErrorMessage(error instanceof Error ? error.message : 'An unknown error occurred');
        }
    };

    const embedDashboard = async (url: string) => {
        try {
            const quickSightEmbedding = await loadQuickSightSDK();
            const containerDiv = document.getElementById('dashboardContainer');
            if (containerDiv && quickSightEmbedding) {
                // @ts-ignore
                const {createEmbeddingContext} = quickSightEmbedding;
                const embeddingContext = await createEmbeddingContext({
                    onChange: (changeEvent: any, metadata: any) => {
                        console.log('Context received a change', changeEvent, metadata);
                    },
                });

                const frameOptions = {
                    url,
                    container: containerDiv,
                    height: "700px",
                    width: "700px", // TODO Do we need to hardocde this?
                    resizeHeightOnSizeChangedEvent: true,
                    onChange: (changeEvent: { eventName: any; }, metadata: any) => {
                        switch (changeEvent.eventName) {
                            case 'FRAME_MOUNTED': {
                                console.log("The frame is mounted.");
                                break;
                            }
                            case 'FRAME_LOADED': {
                                console.log("The frame has loaded.");
                                break;
                            }
                        }
                    },
                };

                await embeddingContext.embedDashboard(frameOptions);
                setAlreadyLoaded(true);
            }
        } catch (error) {
            console.error('Error embedding QuickSight dashboard:', error);
        }
    };

    // Invoke the API when the component loads
    useEffect(() => {
        getEnmbedUrl();

    }, []);

    // Embed the dashboard when the embed URL is available
    useEffect(() => {
        if (embedUrl && !alreadyLoaded) {
            embedDashboard(embedUrl);
        }
    }, [embedUrl]);


    return (
        <div className={styles.container}>
            <h4 style={{ marginBottom: '20px' }}>QuickSite Embedded View</h4>

            {embedUrl ? (
                <div
                    id="dashboardContainer"
                    style={{
                        flex: 1,
                        border: '1px solid #ccc',
                        overflow: 'hidden' // Prevent scrollbars if content is larger

                    }}
                />
            ) : errorMessage ? (
                <p>Error: {errorMessage}</p>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );

};



