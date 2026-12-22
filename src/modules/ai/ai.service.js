"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.askGreenBasketAI = void 0;
const product_model_1 = require("../product/product.model");
const askGreenBasketAI = async (prompt) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error('GEMINI_API_KEY is missing in .env file');
    }
    const products = await product_model_1.Product.find({ stock: { $gt: 0 } })
        .select('name category price discountedPrice unit stock storeName')
        .limit(30);
    const productContext = products
        .map((p) => `- ${p.name} (${p.category}): ${p.discountedPrice ?? p.price} BDT per ${p.unit}, Stock: ${p.stock}, Store: ${p.storeName}`)
        .join('\n');
    const systemInstruction = `You are the helpful shopping assistant for GreenBasket, an online grocery marketplace.
Answer customer questions politely and concisely using the available products below.
If a product is not in the list, mention that it is currently unavailable.

Available Products:
${productContext || 'No products available right now.'}`;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [
                {
                    role: 'user',
                    parts: [{ text: `${systemInstruction}\n\nCustomer Question: ${prompt}` }],
                },
            ],
        }),
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Gemini API Error: ${errorText}`);
    }
    const data = (await response.json());
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        'Sorry, I could not generate a response right now.';
    return { reply };
};
exports.askGreenBasketAI = askGreenBasketAI;
//# sourceMappingURL=ai.service.js.map