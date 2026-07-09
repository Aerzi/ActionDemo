import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PptPreviewPage } from './features/ppt-preview/PptPreviewPage'
import { HomePage } from './pages/HomePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ppt-preview" element={<PptPreviewPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
