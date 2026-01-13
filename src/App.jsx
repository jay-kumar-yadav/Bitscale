import './App.css';
import Header from './components/Header';
import WarningBanner from './components/WarningBanner';
import Toolbar from './components/Toolbar';
import DataGrid from './components/DataGrid';
import Footer from './components/Footer';
import { dummyData } from './data/dummyData';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <WarningBanner />
      <Toolbar />
      <DataGrid data={dummyData} />
      <Footer />
    </div>
  );
}

export default App;
