import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify'
import { Provider } from 'react-redux';
import { store } from './redux/store/store.js';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store ={store}>
    <ToastContainer></ToastContainer>
    <App />
    </Provider>
  </StrictMode>,
)
