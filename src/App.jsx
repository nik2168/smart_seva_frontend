import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './layouts/layout'
import Home from './pages/home'
import Results from './pages/results'
import About from './pages/about'

function App() {
  return (
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="results" element={<Results />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
