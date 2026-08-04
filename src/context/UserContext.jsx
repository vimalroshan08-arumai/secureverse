import { createContext, useState } from 'react'

export const UserContext = createContext()

export const UserProvider = ({ children }) => {
  const [preferences, setPreferences] = useState({
    notifications: true,
    twoFactor: false
  })

  const updatePreferences = (newPrefs) => {
    setPreferences(prev => ({ ...prev, ...newPrefs }))
  }

  return (
    <UserContext.Provider value={{ preferences, updatePreferences }}>
      {children}
    </UserContext.Provider>
  )
}