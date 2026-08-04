import axios from 'axios'

// Simulate an AI chatbot API endpoint. Replace with your actual model.
export const sendChatMessage = async (message) => {
  const response = await axios.post('/api/chatbot/ask', { message })
  return response.data
}