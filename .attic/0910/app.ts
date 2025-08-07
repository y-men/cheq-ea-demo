import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { QuickSightClient, GenerateEmbedUrlForRegisteredUserCommand } from "@aws-sdk/client-quicksight";


export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        // Handle preflight OPTIONS request, maybe will need for CORS
        // if (event.httpMethod === 'OPTIONS') {
        //     return {
        //         statusCode: 200,
        //         headers: {
        //             'Access-Control-Allow-Origin': '*',  // Or your domain (e.g., http://localhost:5173)
        //             'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        //             'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        //         },
        //         body: '',  // Return empty body
        //     };
        // }

        return {
            statusCode: 200,
            headers: {
                'Access-Control-Allow-Origin': '*',  // Required for CORS support to work
                'Access-Control-Allow-Headers': 'Content-Type, Authorization',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            },
            body: JSON.stringify({
                message: 'hello world',
            }),
        };
    } catch (err) {
        console.log(err);
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: 'some error happened',
            }),
        };
    }
};
