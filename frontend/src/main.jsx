import { Providers } from './app/Providers'
import Router from './app/Router'
import ReactDOM from 'react-dom/client'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Providers>
    <Router />
  </Providers>
)
