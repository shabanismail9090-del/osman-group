
import React, { useState, useCallback } from 'react';
import { DeliveryEntry } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import DataEntryView from './components/DataEntryView';
import DashboardView from './components/DashboardView';

type View = 'dataEntry' | 'dashboard';

const initialData: DeliveryEntry[] = [
    { id: '1', date: '2025-09-20', customer: 'محمد سعد', contract: 'الشيخ زايد', depth: 8.5, pipeDia: 1200, qtyPipes: 16, qtyTrucks: 2, truckBy: 'OG', notes: '' },
    { id: '2', date: '2025-09-20', customer: 'محمد سعد', contract: 'الشيخ زايد', depth: 11.5, pipeDia: 1200, qtyPipes: 2, qtyTrucks: 2, truckBy: 'OG', notes: '' },
    { id: '3', date: '2025-09-22', customer: 'تبارك', contract: 'العاصمة الادارية', depth: 7, pipeDia: 1200, qtyPipes: 30, qtyTrucks: 4, truckBy: 'OG', notes: '' },
    { id: '4', date: '2025-09-22', customer: 'تبارك', contract: 'العاصمة الادارية', depth: 9, pipeDia: 1200, qtyPipes: 6, qtyTrucks: 4, truckBy: 'OG', notes: '' },
    { id: '5', date: '2025-09-23', customer: 'ممدوح أبو الحسن', contract: 'الكريمات', depth: 4, pipeDia: 1200, qtyPipes: 6, qtyTrucks: 1, truckBy: 'OG', notes: '' },
    { id: '6', date: '2025-09-23', customer: 'تبارك', contract: 'العاصمة الادارية', depth: 9, pipeDia: 1200, qtyPipes: 21, qtyTrucks: 3, truckBy: 'OG', notes: '' },
    { id: '7', date: '2025-09-24', customer: 'ممدوح أبو الحسن', contract: 'الكريمات', depth: 4, pipeDia: 1200, qtyPipes: 18, qtyTrucks: 3, truckBy: 'OG', notes: '' },
    { id: '8', date: '2025-09-25', customer: 'ممدوح أبو الحسن', contract: 'الكريمات', depth: 4, pipeDia: 1200, qtyPipes: 18, qtyTrucks: 3, truckBy: 'OG', notes: '' },
];

function App() {
  const [view, setView] = useState<View>('dataEntry');
  const [entries, setEntries] = useLocalStorage<DeliveryEntry[]>('deliveryEntries', initialData);
  const [editingEntry, setEditingEntry] = useState<DeliveryEntry | null>(null);

  const handleAddEntry = useCallback((entry: Omit<DeliveryEntry, 'id'>) => {
    setEntries(prev => [...prev, { ...entry, id: new Date().toISOString() }]);
  }, [setEntries]);

  const handleUpdateEntry = useCallback((updatedEntry: DeliveryEntry) => {
    setEntries(prev => prev.map(e => e.id === updatedEntry.id ? updatedEntry : e));
    setEditingEntry(null);
  }, [setEntries]);

  const handleDeleteEntry = useCallback((id: string) => {
    if(window.confirm('Are you sure you want to delete this entry?')) {
        setEntries(prev => prev.filter(e => e.id !== id));
    }
  }, [setEntries]);
  
  const handleEditEntry = useCallback((entry: DeliveryEntry) => {
    setEditingEntry(entry);
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingEntry(null);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
            <div className="bg-white shadow-md rounded-lg p-4 sm:p-6 mb-6">
                <div className="border-b border-slate-200">
                    <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                        <button
                            onClick={() => setView('dataEntry')}
                            className={`${view === 'dataEntry' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200`}
                        >
                            Data Entry & Report
                        </button>
                        <button
                            onClick={() => setView('dashboard')}
                            className={`${view === 'dashboard' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200`}
                        >
                            Dashboard
                        </button>
                    </nav>
                </div>
            </div>

            {view === 'dataEntry' && (
                <DataEntryView 
                    entries={entries}
                    onAddEntry={handleAddEntry}
                    onUpdateEntry={handleUpdateEntry}
                    onDeleteEntry={handleDeleteEntry}
                    onEditEntry={handleEditEntry}
                    editingEntry={editingEntry}
                    onCancelEdit={handleCancelEdit}
                />
            )}
            {view === 'dashboard' && <DashboardView entries={entries} />}
        </div>
      </main>
    </div>
  );
}

export default App;
