import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CharacterCreatePage from './pages/CharacterCreatePage'
import CharacterEditPage from './pages/CharacterEditPage'
import CharacterDetailPage from './pages/CharacterDetailPage'
import CityCreatePage from './pages/CityCreatePage'
import { Layout } from './componentes/Layout'
import { CityEditPage } from './pages/CityEditPage'
import { CityDetailPage } from './pages/CityDetailPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<HomePage />} />
        <Route path='/create' element={<CharacterCreatePage />} />
        <Route path='/edit/:id' element={<CharacterEditPage />} />
        <Route path='/info/:id' element={<CharacterDetailPage />} />
        <Route path='/city/create' element={<CityCreatePage />} />
        <Route path='/city/edit/:id' element={<CityEditPage />} />
        <Route path='/city/:id' element={<CityDetailPage />} />
      </Route>
    </Routes>
  )
}

export default App
