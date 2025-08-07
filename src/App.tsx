import React from 'react';
import HomePage from './components/HomePage/HomePage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScaleDataEnginePage from './components/ProductsSection/ScaleDataEngine/ScaleDataEnginePage';
import GenerativeAIDEPage from './components/ProductsSection/GenerativeAIDE/GenerativeAIDEPage';
import GovernmentPage from './components/ProductsSection/Government/GovernmentPage';
import AutomationPage from './components/ProductsSection/Automation/AutomationPage';
import DonovanPage from './components/ProductsSection/Donovan/DonovanPage';
import GenAiPage from './components/ProductsSection/GENAIPlatform/GenAiPage';
import EvaluationPage from './components/ProductsSection/Evaluation/EvaluationPage';
import PublicSectorPage from './components/ProductsSection/PublicSector/PublicSectorPage';
import EnterprisePage from './components/ProductsSection/Enterprise/EnterprisePage';

// Update the import path to match the actual file location and filename
// If your GovernmentPage component is actually located at './components/GovernmentPage/GovernmentPage', update the import as follows:
// Or, if the file does not exist, create 'GovernmentPage.tsx' in the correct folder.
const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ScaleDataEngine" element={<ScaleDataEnginePage />} />
        <Route path="/GenerativeAIDE" element={<GenerativeAIDEPage />} />
        <Route path="/Government" element={<GovernmentPage />} />
        <Route path="/Automation" element={<AutomationPage />} />
        <Route path="/Donovan" element={<DonovanPage />} />
        <Route path="/GENAIPlatform" element={<GenAiPage />} />
        <Route path="/Evaluation" element={<EvaluationPage />} />
        <Route path="/PublicSector" element={<PublicSectorPage />} />
        <Route path="/Enterprise" element={<EnterprisePage />} />



        {/* Remove or fix the GovernmentPage import and route if the file does not exist */}
      </Routes>
    </Router>
  );
};

export default App;