import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import MainLayout from './components/layout/MainLayout'
import DashboardPage from './pages/DashboardPage'
import SensorsPage from './pages/SensorsPage'
import CropRotationPage from './pages/CropRotationPage'
import NotesPage from './pages/NotesPage'
import WeatherPage from './pages/WeatherPage'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="/sensors" element={<SensorsPage />} />
            <Route path="/crop-rotation" element={<CropRotationPage />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/weather" element={<WeatherPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
