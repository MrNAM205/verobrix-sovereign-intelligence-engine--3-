
import React, { useState, useEffect } from 'react';
import { Briefcase, Plus, X, Edit, Trash2, FileText, Calendar, ArrowRight } from 'lucide-react';
import { Case, CaseEvent } from '../types';
import { getCaseTrackerData, saveCaseTrackerData } from '../services/storage';

const CaseTracker: React.FC = () => {
  const [cases, setCases] = useState<Case[]>([]);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadedCases = getCaseTrackerData();
    setCases(loadedCases);
    if (loadedCases.length > 0) {
      setSelectedCase(loadedCases[0]);
    }
  }, []);

  useEffect(() => {
    saveCaseTrackerData(cases);
  }, [cases]);

  const handleAddCase = () => {
    setIsModalOpen(true);
  };

  const handleSaveCase = (caseData: Omit<Case, 'id' | 'events' | 'associatedDocuments'>) => {
    const newCase: Case = {
      ...caseData,
      id: Date.now().toString(),
      events: [],
      associatedDocuments: [],
    };
    setCases([...cases, newCase]);
    setIsModalOpen(false);
  };

  return (
    <div className="flex h-full gap-6">
      {/* Case List */}
      <div className="w-1/3 bg-slate-900 rounded-lg p-4 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-amber-500 flex items-center">
            <Briefcase className="mr-2" />
            My Cases
          </h2>
          <button
            onClick={handleAddCase}
            className="p-2 bg-amber-500 text-slate-900 rounded-full hover:bg-amber-400 transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
        <div className="overflow-y-auto">
          {cases.map((c) => (
            <div
              key={c.id}
              className={`p-3 rounded-lg cursor-pointer mb-2 ${
                selectedCase?.id === c.id ? 'bg-slate-800' : 'hover:bg-slate-800/50'
              }`}
              onClick={() => setSelectedCase(c)}
            >
              <h3 className="font-bold text-slate-100">{c.title}</h3>
              <p className="text-sm text-slate-400">{c.description}</p>
              <span
                className={`text-xs font-mono px-2 py-1 rounded-full mt-2 inline-block ${
                  c.status === 'Open' ? 'bg-blue-500/20 text-blue-300' : 'bg-green-500/20 text-green-300'
                }`}
              >
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Case Details */}
      <div className="w-2/3 bg-slate-900 rounded-lg p-6">
        {selectedCase ? (
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-amber-500">{selectedCase.title}</h1>
                <p className="text-slate-400 mt-1">{selectedCase.description}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-800 rounded-md"><Edit size={18} /></button>
                <button className="p-2 hover:bg-slate-800 rounded-md text-red-500"><Trash2 size={18} /></button>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-slate-200 mb-3">Timeline</h3>
              <div className="space-y-4">
                {selectedCase.events.map((event, index) => (
                  <div key={event.id} className="flex items-center gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 bg-amber-500 rounded-full z-10"></div>
                      {index < selectedCase.events.length - 1 && (
                        <div className="w-0.5 h-12 bg-slate-700"></div>
                      )}
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-500">{event.date}</p>
                      <p className="font-medium text-slate-300">{event.description}</p>
                    </div>
                  </div>
                ))}
                 {selectedCase.events.length === 0 && (
                  <div className="text-sm text-slate-500">No events added yet.</div>
                )}
              </div>
            </div>
            
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-slate-200 mb-3">Associated Documents</h3>
               <div className="text-sm text-slate-500">No documents linked yet.</div>
            </div>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-500">
            <Briefcase size={48} />
            <p className="mt-4 text-lg">Select a case to view details or add a new one.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <CaseModal onClose={() => setIsModalOpen(false)} onSave={handleSaveCase} />
      )}
    </div>
  );
};



interface CaseModalProps {
    onClose: () => void;
    onSave: (caseData: Omit<Case, 'id' | 'events' | 'associatedDocuments'>) => void;
}

const CaseModal: React.FC<CaseModalProps> = ({ onClose, onSave }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState<'Open' | 'Closed' | 'Pending'>('Open');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onSave({ title, description, status });
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-slate-900 rounded-lg shadow-xl p-8 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-2xl font-bold text-amber-500 mb-6">Add New Case</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="title" className="block text-sm font-medium text-slate-400 mb-2">Case Title</label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-slate-100 focus:ring-amber-500 focus:border-amber-500"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="description" className="block text-sm font-medium text-slate-400 mb-2">Description</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-slate-100 focus:ring-amber-500 focus:border-amber-500"
                        />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="status" className="block text-sm font-medium text-slate-400 mb-2">Status</label>
                        <select
                            id="status"
                            value={status}
                            onChange={(e) => setStatus(e.target.value as any)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-slate-100 focus:ring-amber-500 focus:border-amber-500"
                        >
                            <option>Open</option>
                            <option>Closed</option>
                            <option>Pending</option>
                        </select>
                    </div>
                    <div className="flex justify-end gap-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-700 rounded-md hover:bg-slate-600 transition-colors">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-amber-500 text-slate-900 rounded-md hover:bg-amber-400 transition-colors">Save Case</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


export default CaseTracker;
