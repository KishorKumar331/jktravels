import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DestinationPage from './pages/DestinationPage';
import PackageDetails from './pages/PackageDetails';
import AdminLogin from './pages/Admin/AdminLogin';
import AdminDashboard from './pages/Admin/AdminDashboard';
import PackageEditor from './pages/Admin/PackageEditor';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  useEffect(() => {
    const observeElements = () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
      return observer;
    };

    let observer = observeElements();
    
    // Re-observe when DOM changes (e.g. on navigation)
    const mutationObserver = new MutationObserver(() => {
      observer.disconnect();
      observer = observeElements();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="App">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destination/:name" element={<DestinationPage />} />
          <Route path="/package/:id" element={<PackageDetails />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/create" element={<PackageEditor />} />
          <Route path="/admin/edit/:dest/:slug" element={<PackageEditor />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
