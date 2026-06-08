const dns = require('dns');
const dotenv = require('dotenv');
dotenv.config();

// Set DNS servers to Google and Cloudflare to bypass ISP blocks
dns.setServers(['8.8.8.8', '1.1.1.1']);

async function testHF() {
    const key = process.env.HF_API_KEY;
    const model = 'google/flan-t5-large';
    const url = `https://api-inference.huggingface.co/models/${model}`;

    console.log(`Testing HF (Custom DNS) on ${url}...`);
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${key}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                inputs: "Say hello",
                parameters: { max_new_tokens: 10 }
            })
        });

        const text = await response.text();
        console.log("Status:", response.status);
        try {
            const data = JSON.parse(text);
            console.log("JSON Data:", JSON.stringify(data, null, 2));
        } catch (e) {
            console.log("Raw Response (Non-JSON):", text.substring(0, 200));
        }
    } catch (e) {
        console.error("HF Fetch Error:", e.message);
    }
}

testHF();
