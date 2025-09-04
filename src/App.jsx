import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import AnnexureLanding from "./components/comform/AnnexureLanding";
import ComingSoonPage from "./components/ComingSoonPage";


export default function App() {
  return (
    <Router>

      <Routes>
         <Route path="/" element={<LandingPage />} />
        <Route path="/form" element={<AnnexureLanding />} />
        <Route path="/safety" element={<ComingSoonPage title="Safety Review Forms" />} />
        <Route path="/documents" element={<ComingSoonPage title="Document Management" />} />
        <Route path="/compliance" element={<ComingSoonPage title="Compliance Tracking" />} />
      </Routes>
    </Router>
  );
}
