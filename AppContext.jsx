import { createContext, useState } from "react"

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const [user, setUser] = useState(null)
    const [showLogin, setShowLogin] = useState(false)
    const [token, setToken] = useState(localStorage.getItem('token'))
    const [credit, setCredit] = useState(false)

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const logout = () => {
        localStorage.removeItem('token')
        setToken('')
        setUser(null)
    }

    const generateImage = async (prompt) => {
        // Backend se connect hoga baad mein
    }

    const value = {
        user, setUser,
        showLogin, setShowLogin,
        backendUrl,
        token, setToken,
        credit, setCredit,
        logout,
        generateImage,
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider