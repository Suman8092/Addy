import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';

// Layout
import App from './App.jsx';

// Pages
import Home from './pages/Home.jsx';
import WhoWeAre from './pages/WhoWeAre.jsx';
import WhatWeOffer from './pages/WhatWeOffer.jsx';
import OurWork from './pages/OurWork.jsx';
import Contact from './pages/Contact.jsx';

// सभी Routes यहाँ डिफाइन करें
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // यह मेन लेआउट (Navbar/Footer) है
    children: [
      // इसके अंदर वो पेज दिखेंगे जो URL के हिसाब से बदलेंगे
      { path: '/', element: <Home /> },
      { path: '/who-we-are', element: <WhoWeAre /> },
      { path: '/what-we-offer', element: <WhatWeOffer /> },
      { path: '/our-work', element: <OurWork /> },
      { path: '/contact', element: <Contact /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);