import './index.css'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import {Provider} from "react-redux"
import { store } from './redux/store.js'

export const  serverUrl = " https://real-time-chat-app-backend-5kjr.onrender.com"
createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <Provider store={store}>
    <App />
    </Provider>
    </BrowserRouter>
  
)
