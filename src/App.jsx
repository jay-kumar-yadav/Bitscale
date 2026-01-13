import { useState, useEffect, useMemo } from 'react';
import './App.css';
import Header from './components/Header';
import WarningBanner from './components/WarningBanner';
import Toolbar from './components/Toolbar';
import DataGrid from './components/DataGrid';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import { dummyData } from './data/dummyData';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [toasts, setToasts] = useState([]);

  // Apply dark mode to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('bg-gray-900');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('bg-gray-900');
    }
  }, [darkMode]);

  // Filter data based on search query
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return dummyData;
    
    const query = searchQuery.toLowerCase();
    return dummyData.filter((row) => {
      return (
        row.importedData.name.toLowerCase().includes(query) ||
        row.companyName?.toLowerCase().includes(query) ||
        row.companyWebsite?.toLowerCase().includes(query) ||
        row.emailWaterfall.text?.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  // Toast management
  const addToast = (message, type = 'info', duration = 3000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type, duration }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Row selection handlers
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRows(new Set(filteredData.map((row) => row.id)));
      addToast(`${filteredData.length} rows selected`, 'success');
    } else {
      setSelectedRows(new Set());
      addToast('Selection cleared', 'info');
    }
  };

  const handleSelectRow = (rowId, checked) => {
    setSelectedRows((prev) => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(rowId);
      } else {
        newSet.delete(rowId);
      }
      return newSet;
    });
  };

  // Export functionality
  const handleExport = () => {
    if (selectedRows.size === 0) {
      addToast('Please select rows to export', 'warning');
      return;
    }
    
    const dataToExport = filteredData.filter((row) => selectedRows.has(row.id));
    const csv = [
      ['Imported Data', 'Last Updated', 'Company Name', 'Company Website', 'LinkedIn URL', 'Email Status'],
      ...dataToExport.map((row) => [
        row.importedData.name,
        row.lastUpdated || '',
        row.companyName || '',
        row.companyWebsite || '',
        row.linkedInUrl || '',
        row.emailWaterfall.text || '',
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bitscale-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    addToast(`Exported ${selectedRows.size} rows successfully`, 'success');
  };

  // Bulk actions
  const handleBulkDelete = () => {
    if (selectedRows.size === 0) {
      addToast('Please select rows to delete', 'warning');
      return;
    }
    addToast(`${selectedRows.size} rows deleted`, 'success');
    setSelectedRows(new Set());
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ctrl/Cmd + K for search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('search-input')?.focus();
      }
      // Ctrl/Cmd + A for select all
      if ((e.ctrlKey || e.metaKey) && e.key === 'a' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        handleSelectAll(true);
      }
      // Escape to clear selection
      if (e.key === 'Escape') {
        setSelectedRows(new Set());
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [filteredData]);

  return (
    <div className={`min-h-screen transition-colors ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <WarningBanner />
      <Toolbar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery}
        selectedCount={selectedRows.size}
        onExport={handleExport}
        onBulkDelete={handleBulkDelete}
      />
      <DataGrid 
        data={filteredData} 
        selectedRows={selectedRows}
        onSelectAll={handleSelectAll}
        onSelectRow={handleSelectRow}
        onToast={addToast}
      />
      <Footer darkMode={darkMode} />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

export default App;
