const OpenAI = require('openai');
const ChatHistory = require('../models/ChatHistory');
const Product = require('../models/Product');

// Initialize OpenAI client only if API key is available
let openai = null;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-placeholder-key-for-development') {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

exports.chat = async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    const userId = req.user._id;

    // Get or create chat history
    let chatHistory = await ChatHistory.findOne({ user: userId, sessionId });
    if (!chatHistory) {
      chatHistory = new ChatHistory({ user: userId, sessionId, messages: [] });
    }

    // Add user message
    chatHistory.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });

    let aiResponse;

    if (openai) {
      // Get recent messages for context
      const recentMessages = chatHistory.messages.slice(-10);

      // Create system prompt
      const systemPrompt = `You are an AI shopping assistant for refurbished electronics. Help users find the best refurbished products based on their needs, budget, and preferences.

Available product categories: smartphones, laptops, tablets, smartwatches, headphones, gaming-consoles, cameras

Condition grades:
- A: Like new, minimal wear
- B: Good condition, some wear
- C: Fair condition, noticeable wear but fully functional

Always recommend products within user's budget, explain condition grades, and highlight warranty information.

If user asks about specific products, provide detailed information including price, condition, warranty, and battery health if applicable.

Be helpful, conversational, and focus on finding the best value refurbished electronics.`;

      // Get AI response
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: systemPrompt },
          ...recentMessages.map(msg => ({ role: msg.role, content: msg.content }))
        ],
        max_tokens: 500,
        temperature: 0.7
      });

      aiResponse = completion.choices[0].message.content;
    } else {
      // Fallback response when OpenAI is not available
      aiResponse = "I'm sorry, but the AI assistant is currently unavailable. Please check back later or browse our products directly. We have great refurbished electronics including smartphones, laptops, and more!";
    }

    // Add AI response to history
    chatHistory.messages.push({
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date()
    });

    await chatHistory.save();

    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ message: 'Error processing chat request' });
  }
};

exports.getChatHistory = async (req, res) => {
  try {
    const chatHistory = await ChatHistory.findOne({
      user: req.user._id,
      sessionId: req.params.sessionId
    });

    if (!chatHistory) {
      return res.json({ messages: [] });
    }

    res.json({ messages: chatHistory.messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};