import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from 'react-router'

import App from './components/App'
import Home from './components/Home'
import Type from './components/Type'

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Home />} />
    <Route path="type" element={<Type />} />
    <Route path="stock" />
    <Route path="pricing" />
    <Route path="finalise" />
    <Route path="summary" />
  </Route>,
)

const router = createBrowserRouter(routes)

export default router
