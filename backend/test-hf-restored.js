const dotenv = require('dotenv');
dotenv.config();

async function testHF() {
    const key = process.env.HF_API_KEY;
    const model = 'microsoft/Phi-3-mini-4k-instruct';
    const url = `https://api-inference.hf.co/models/${model}`;

    console.log(`Testing HF on ${url}...`);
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
        const data = await response.json();
        console.log("Status:", response.status);
        console.log("Data:", JSON.stringify(data, null, 2));
    } catch (e) {
        console.error("HF Fetch Error:", e.message);
    }
}

testHF();
