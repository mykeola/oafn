import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

// Reverb acts like Pusher, so we use the Pusher library
window.Pusher = Pusher;

const createEcho = (token) => {
    return new Echo({
        broadcaster: 'reverb',
        key: 'app-key', // Must match REVERB_APP_KEY in Laravel .env
        wsHost: process.env.NEXT_PUBLIC_REVERB_HOST,
        wsPort: process.env.NEXT_PUBLIC_REVERB_PORT ?? 80,
        wssPort: process.env.NEXT_PUBLIC_REVERB_PORT ?? 443,
        forceTLS: (process.env.NEXT_PUBLIC_REVERB_SCHEME ?? 'https') === 'https',
        enabledTransports: ['ws', 'wss'],
        authEndpoint: `${process.env.NEXT_PUBLIC_API_URL}/broadcasting/auth`,
        auth: {
            headers: {
                Authorization: `Bearer ${token}`, // Pass the user's token
                Accept: 'application/json',
            },
        },
    });
};

export default createEcho;