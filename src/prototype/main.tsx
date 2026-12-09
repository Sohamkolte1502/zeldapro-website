import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ZPrototype } from './ZPrototype'

const root = document.getElementById('root')
if (!root) {
  throw new Error('Missing #root for z-prototype')
}

createRoot(root).render(
  <StrictMode>
    <ZPrototype />
  </StrictMode>,
)