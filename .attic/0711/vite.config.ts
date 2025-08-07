import {defineConfig, ViteDevServer} from 'vite';
import react from '@vitejs/plugin-react';
import jwt from 'jsonwebtoken';

// Define your token generation function
const generateToken = () => {
    const payload =

        {
            "user": {
                "username": "guest_user",
                "first_name": "Guest",
                "last_name": "User"
            },
            "resources": [
                {
                    "type": "dashboard",
                    "id": "01ce0364-a79c-463b-b971-4775d5bbbdf1"
                }
            ],
            "rls": [],  // Optional: Define any Row-Level Security rules
        }
    //     {
    //     user: {
    //         username: "guest",
    //         first_name: "Guest",
    //         last_name: "User"
    //     },
    //     resources: [{
    //         type: "dashboard",
    //         id: "01ce0364-a79c-463b-b971-4775d5bbbdf1"
    //     }],
    //     rls_rules: [],  // Row level security rules if needed
    //     aud: "superset"
    // };

    // const payload = {
    //     resources: [{
    //         id: "01ce0364-a79c-463b-b971-4775d5bbbdf1",
    //         type: "dashboard"
    //     }],
    //     rls_rules: [],
    //     user: {
    //         username: "guest",
    //         first_name: "Guest",
    //         last_name: "User"
    //     },
    //     aud: "superset",
    //     type: "guest",
    //     roles: ["Public"]  // Add roles
    //
    // };

    // return jwt.sign(payload, 'g+3nWpuN3rMAWkdA90zHFDf2/Pn4Sy/sgbtWGhwdeadewGhqd8TydHox', {
    //     algorithm: 'HS256',
    //     noTimestamp: true  // Simpler than using expiresIn
    // });

    console.log('> Payload being signed:', JSON.stringify(payload, null, 2));

    const token = jwt.sign(payload, 'g+3nWpuN3rMAWkdA90zHFDf2/Pn4Sy/sgbtWGhwdeadewGhqd8TydHox', {
        algorithm: 'HS256',
        noTimestamp: true
    });

    // Decode and log the token to verify contents
    const decoded = jwt.decode(token);
    console.log('> Decoded token:', JSON.stringify(decoded, null, 2));

    return token;

};

export default defineConfig({
    plugins: [
        react(),
        {
            name: 'configure-server',
            configureServer(server: ViteDevServer) {

                // Generate token for superset request
                server.middlewares.use((req, res, next) => {
                   // console.log('> Request URL:', req.url); // Log all requests

                    if (req.url === '/api/guest-token') {
                        console.log('> Guest token requested');
                        res.setHeader('Content-Type', 'application/json');
                        const token = generateToken();
                        console.log('> Token generated:', token.slice(0, 20) + '...');
                        res.end(JSON.stringify({token}));
                        return;
                    }
                    next();
                });

                console.log('🚀 Server configured with guest token endpoint at: http://localhost:5173/api/guest-token');
            },
        },
    ],
    server: {
        port: 5173
    }
});
