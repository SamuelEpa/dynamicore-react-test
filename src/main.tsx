import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UsersListPage from './pages/UsersListPage.tsx'
import UserFormPage from './pages/UserFormPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/users" element={<UsersListPage />} />
        <Route path="/form" element={<UserFormPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
