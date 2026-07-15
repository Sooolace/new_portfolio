// src/App.jsx
import AppRoutes from './routes/AppRoutes.jsx'
import FloatingSidebar from './components/common/FloatingSidebar'
import Navbar from './components/common/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <FloatingSidebar side="left" />
      <FloatingSidebar side="right" />

      <div style={{ paddingTop: "88px" }}>
        <AppRoutes />
      </div>
    </>
  )
}

export default App