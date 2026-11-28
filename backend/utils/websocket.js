const WebSocket = require('ws');

let wss = null;

function initWebSocket(server) {
    wss = new WebSocket.Server({ server });

    wss.on('connection', (ws) => {
        console.log('[WS] New client connected. Total connected clients:', wss.clients.size);

        // Send welcome / ping confirmation
        ws.send(JSON.stringify({
            type: 'CONNECTED',
            message: 'Connected to live notifications hub',
            timestamp: new Date().toISOString()
        }));

        ws.on('close', () => {
            console.log('[WS] Client disconnected. Total connected clients:', wss.clients.size);
        });

        ws.on('error', (err) => {
            console.error('[WS ERROR]', err.message);
        });
    });

    return wss;
}

function broadcastNotification({ title, message, type = 'info', data = null }) {
    if (!wss) {
        console.warn('[WS] WebSocket server not initialized yet.');
        return;
    }

    const payload = JSON.stringify({
        id: 'notif_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
        title,
        message,
        type,
        data,
        timestamp: new Date().toISOString()
    });

    console.log(`[WS BROADCAST] Sending "${title}" to ${wss.clients.size} clients.`);

    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(payload);
        }
    });
}

module.exports = {
    initWebSocket,
    broadcastNotification
};
