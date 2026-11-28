import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
// Case studies are heavy (diagrams, long content), so each route loads on demand.
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
import ScrollManager from "./components/ScrollManager";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Suspense fallback={<div className="min-h-screen bg-paper" aria-busy="true" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        {/* Anything else falls back to the homepage rather than a blank
            404 page, since this is a single-portfolio site. */}
        <Route path="*" element={<HomePage />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
