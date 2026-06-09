import { LoginPage } from './features/auth/pages/LoginPage'
import { AdmissionForm } from './features/admission/pages/AdmissionForm'
import { StudentsList } from './features/admission/pages/StudentsList'
import { StudentProfile } from './features/admission/pages/StudentProfile'
import { Dashboard } from './features/admission/pages/Dashboard'
import { Settings } from './features/admission/pages/Settings'
import { Routes, Route } from 'react-router-dom'
import { AdmissionLayout } from './features/admission/layout/AdmissionLayout'
function App() {
  return (
      <div className="App">
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route path="/admission" element={<AdmissionLayout />}>
            <Route path="form" element={<AdmissionForm />} />
            <Route path="students" element={<StudentsList />} />
            <Route path="student/:id" element={<StudentProfile />} />
            <Route index element={<Dashboard />} />
          
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </div>
  )
}

export default App
