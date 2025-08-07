import {embedDashboard} from "@superset-ui/embedded-sdk";
import {useEffect} from "react";

const fetchGuestTokenFromBackend = async (): Promise<string> => {
    try {
        console.log(' >> fetchGuestTokenFromBackend');
        const response = await fetch('/api/guest-token');
        const data = await response.json();
        console.log(' >> token data');
        console.dir(data);
        return data.token;
    } catch (error) {
        console.error('Error fetching guest token:', error);
        throw error;
    }
};

export default () => {
    useEffect(() => {
        embedDashboard({
            id: "01ce0364-a79c-463b-b971-4775d5bbbdf1", // Given by the Superset embedding UI
            supersetDomain: "http://localhost:8088/",
            // @ts-ignore
            mountPoint: document.getElementById("my-superset-container"), // any html element that can contain an iframe
            fetchGuestToken: () => fetchGuestTokenFromBackend(),
            dashboardUiConfig: { // dashboard UI config: hideTitle, hideTab, hideChartControls, filters.visible, filters.expanded (optional), urlParams (optional)
                hideTitle: true,
                filters: {
                    expanded: true,
                },
            },
            // optional additional iframe sandbox attributes
            // iframeSandboxExtras: [
            //     'allow-same-origin',
            //     'allow-scripts',
            //     'allow-forms',
            //     'allow-top-navigation',
            //     'allow-popups',
            //     'allow-popups-to-escape-sandbox'
            // ]
        });

    }, []);


    return <>
        <h3>Superset Embedded View</h3>
        <div
            id="my-superset-container"
            style={{
                width: '100vh',          // Adjust to take full width of the container
                height: '80vh',          // Take up 80% of the viewport height
                border: '2px solid #ccc',
                padding: '8px',          // Inner spacing
            }}
        />
    </>

}

