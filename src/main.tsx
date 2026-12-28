import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { EstateProvider } from './context/EstateContext'
import './index.css'
ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <EstateProvider>
      <App />
    </EstateProvider>
  </BrowserRouter>,
)
