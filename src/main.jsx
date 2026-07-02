import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { DataProvider } from "../context/Datacontext.jsx";
import { Pokeprovider } from '../context/Datacontext.jsx';
createRoot(document.getElementById('root')).render(
  <DataProvider >
    <Pokeprovider>
      <App />
    </Pokeprovider>
  </DataProvider>
)
