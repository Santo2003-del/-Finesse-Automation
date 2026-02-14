import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import PageWrapper from './pages/public/PageWrapper';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<PageWrapper pageKey="home" />} />
                    <Route path="/about" element={<PageWrapper pageKey="about" />} />
                    <Route path="/services" element={<PageWrapper pageKey="services" />} />
                    <Route path="/solutions" element={<PageWrapper pageKey="solutions" />} />
                    <Route path="/projects" element={<PageWrapper pageKey="projects" />} />
                    <Route path="/clients" element={<PageWrapper pageKey="clients" />} />
                    <Route path="/downloads" element={<PageWrapper pageKey="downloads" />} />
                    <Route path="/contact" element={<PageWrapper pageKey="contact" />} />
                    <Route path="/deck" element={<PageWrapper pageKey="deck" />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App;
