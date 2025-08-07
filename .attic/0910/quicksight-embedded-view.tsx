import React, { useEffect, useState } from 'react';

export default () => {
    const [apiResponse, setApiResponse] = useState<string | null>(null);

    // Function to invoke the API Gateway endpoint
    const invokeHelloApi = async () => {
        const apiUrl = 'https://bexl1uj06d.execute-api.us-east-1.amazonaws.com/Prod/embedurl';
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
            setApiResponse(data.message); // Pretty-print JSON response
        } catch (error) {
            console.error('Error invoking API:', error);
        }
    };

    // Invoke the API when the component loads
    useEffect(() => {
        invokeHelloApi();
    }, []);

    return (
        <div>
            {apiResponse ? <pre>{apiResponse}</pre> : <p>Loading...</p>}
        </div>
    );
};



