import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { BiDashboardsCaseStudy } from './pages/BiDashboardsCaseStudy'
import { CholoSaveCaseStudy } from './pages/CholoSaveCaseStudy'
import { MrvWrapperCaseStudy } from './pages/MrvWrapperCaseStudy'

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/data-analytics-bi" element={<BiDashboardsCaseStudy />} />
          <Route path="/projects/cholosave" element={<CholoSaveCaseStudy />} />
          <Route path="/projects/mrv-wrapper" element={<MrvWrapperCaseStudy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
