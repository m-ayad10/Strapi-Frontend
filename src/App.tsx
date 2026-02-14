import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TravelProvider, useTravel } from '@/context/TravelContext';
import { HomePage } from '@/pages/HomePage';
import { ManagePage } from '@/pages/ManagePage';
import { Toaster } from 'sonner';

function App() {
  return (
    <TravelProvider>
      <GlobalStyles />
      <Toaster position="top-center" duration={1400} />
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/manage" element={<ManagePage />} />
        </Routes>
      </Router>
    </TravelProvider>
  );
}

function GlobalStyles() {
  const { tenantData } = useTravel();

  // Apply background and text color to body to ensure full coverage
  if (tenantData) {
    document.body.style.backgroundColor = tenantData.backgroundColor || '#f8fafc';
    document.body.style.color = tenantData.color || '#1e293b';
    document.body.style.minHeight = '100vh';
  }

  return null;
}

export default App;