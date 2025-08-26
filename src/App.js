import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import HomePage from './components/HomePage';
import SearchTablePage from './components/SearchTablePage';
import SearchChartPage from './components/SearchChartPage';
import SOpioidWChartPage from './components/charts/SOpioidWChartPage';
import SAncQualityChartPage from './components/charts/SAncQualityChartPage';
import BracaChartPage from './components/charts/BracaChartPage';
import Topbar from './components/Topbar';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Topbar />
        <Routes>
          <Route exact path="/" element={<HomePage />} />
          <Route path="/searchtable" element={<SearchTablePage />} />
          <Route path="/searchchart" element={<SearchChartPage />} />
          <Route path="/searchchart/s_opioid_w" element={<SOpioidWChartPage />} />
          <Route path="/searchchart/s_anc_quality" element={<SAncQualityChartPage />} />
          <Route path="/searchchart/braca1_2" element={<BracaChartPage />} />
        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
