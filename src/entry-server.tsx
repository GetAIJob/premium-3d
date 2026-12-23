import { renderToString } from 'react-dom/server'
import App from './App'

export { workSrc } from './content/assets'
export { builds } from './content/builds'

export const render = () => renderToString(<App />)
