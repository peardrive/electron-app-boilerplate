import { createRoot } from 'react-dom/client'

// Plus Jakarta Sans is bundled, so the app looks right offline.
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'

// Tailwind layers + pearkit base styles (import once, at the app root).
import 'pearkit/global.css'
import './index.css'

import { App } from './App'

const container = document.getElementById('root')
if (!container) throw new Error('#root is missing from src/renderer/index.html')

createRoot(container).render(<App />)
