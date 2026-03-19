import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Entry from './EntryPage.jsx'
//import GeminiChat from './AI1.jsx'
/*import App from './App.jsx'*/

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Entry />
  </StrictMode>,
)