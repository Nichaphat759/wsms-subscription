import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom'
import { SubscriptionPage } from './pages/SubscriptionPage.tsx'
import './index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <SubscriptionPage />
      </div>
    </Router>
  );
}

export default App;
