import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Questionnaire from "@/pages/Questionnaire";
import Results from "@/pages/Results";
import { AssessmentProvider } from '@/contexts/AssessmentContext';

export default function App() {
  return (
    <AssessmentProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/questionnaire" element={<Questionnaire />} />
        <Route path="/results" element={<Results />} />
      </Routes>
    </AssessmentProvider>
  );
}
