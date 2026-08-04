import { useState } from 'react'
import { askChatbot } from '../services/chatbotService'

export const useChatbot = () => {
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async (message) => {
    setLoading(true)
    try {
      const res = await askChatbot(message)
      setResponse(res.data.reply)
    } catch (err) {
      setResponse('Error communicating with AI')
    } finally {
      setLoading(false)
    }
    return response
  }

  return { response, loading, sendMessage }
}