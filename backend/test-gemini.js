const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// The SDK might not support passing apiVersion in the constructor directly in this version
// But let's check the docs mentally. Usually it's in the getGenerativeModel or global config.
// Let's try to just use the most basic model name: gemini-pro
const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

async function test() {
    try {
        const result = await model.generateContent("Say hello test");
        const response = await result.response;
        console.log("Gemini Success:", response.text());
    } catch (error) {
        console.error("Gemini Error:", error);
    }
}

test();
