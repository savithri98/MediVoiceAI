const https = require('https');
const dotenv = require('dotenv');
dotenv.config();

async function testIP() {
    const key = process.env.GEMINI_API_KEY;
    // Using one of the IPs found via nslookup
    const ip = '216.239.32.223';
    const url = `https://${ip}/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;
    const agent = new https.Agent({
        rejectUnauthorized: false
    });

    console.log(`Testing Gemini (Nuclear IP Fix) on ${url}...`);
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Host': 'generativelanguage.googleapis.com' // Crucial to keep the host header
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Say hello" }] }]
            }),
            // @ts-ignore
            agent: agent
        });

        const data = await response.json();
        console.log("Status:", response.status);
        console.log("Data:", JSON.stringify(data, null, 2));
    } catch (e) {
        console.error("IP Fetch Error:", e.message);
    }
}

testIP();
