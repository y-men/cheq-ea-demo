// vite.config.ts

import { defineConfig, ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import fetch from 'node-fetch';

export default defineConfig({
    plugins: [
        react(),
        {
            name: 'configure-server',
            configureServer(server: ViteDevServer) {
                server.middlewares.use(async (req, res, next) => {
                    if (req.url === '/api/guest-token') {
                        console.log('> Guest token requested');

                        const supersetUrl = 'http://localhost:8088'; // Replace with your Superset URL
                        const payload = {
                            user: {
                                username: 'guest_user',
                                first_name: 'Guest',
                                last_name: 'User',
                            },
                            resources: [
                                {
                                    type: 'dashboard',
                                    id: '01ce0364-a79c-463b-b971-4775d5bbbdf1',
                                },
                            ],
                            rls: [],
                        };

                        try {
                            // Authenticate with Superset to get an access token
                            const loginResponse = await fetch(`${supersetUrl}/api/v1/security/login`, {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                                body: JSON.stringify({
                                    username: 'admin', // Superset username
                                    password: 'admin', // Superset password
                                    provider: 'db', // Authentication provider
                                    refresh: true,
                                }),
                            });

                            if (!loginResponse.ok) {
                                const errorText = await loginResponse.text();
                                console.error('Error logging in to Superset:', errorText);
                                res.statusCode = loginResponse.status;
                                res.end(errorText);
                                return;
                            }

                            const loginData = await loginResponse.json();
                            // @ts-ignore
                            const accessToken = loginData.access_token;

                            console.log(`> Access token received: ${accessToken}`);

                            // Now, request the guest token
                            const response = await fetch(`${supersetUrl}/api/v1/security/guest_token`, {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json',
                                    'Authorization': `Bearer ${accessToken}`,
                                },
                                body: JSON.stringify(payload),
                            });

                            if (!response.ok) {
                                const errorText = await response.text();
                                console.error('Error requesting guest token from Superset:', errorText);
                                res.statusCode = response.status;
                                res.end(errorText);
                                return;
                            }

                            const data = await response.json();
                            // @ts-ignore
                            const token = data.token;
                            console.log('> Guest token received from Superset');

                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ token }));
                        } catch (error) {
                            console.error('Error fetching guest token:', error);
                            res.statusCode = 500;
                            res.end('Error fetching guest token');
                        }
                        return;
                    }
                    next();
                });

                console.log(
                    '🚀 Server configured with guest token endpoint at: http://localhost:5173/api/guest-token'
                );
            },
        },
    ],
    server: {
        port: 5173,
    },
});
