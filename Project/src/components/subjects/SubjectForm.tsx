import React, { useState } from 'react';
import { CalendarIcon, Plus } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useStudyContext } from '../../context/StudyContext';

const SubjectForm: React.FC = () => {
  const { addSubject } = useStudyContext();
  const [name, setName] = useState('');
  const [examDate, setExamDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Subject name is required');
      return;
    }

    if (!examDate) {
      setError('Exam date is required');
      return;
    }

    // Validate that the exam date is in the future
    const selectedDate = new Date(examDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setError('Exam date must be in the future');
      return;
    }

    addSubject(name, examDate);
    setName('');
    setExamDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
      <h3 className="font-semibold text-lg text-slate-900 mb-4">Add New Subject</h3>
      
      <div className="space-y-4">
        <Input
          label="Subject Name"
          placeholder="e.g., Mathematics"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />
        
        <div>
          <label htmlFor="examDate" className="block text-sm font-medium text-slate-700 mb-1">
            Exam Date
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
              <CalendarIcon size={16} />
            </div>
            <input
              type="date"
              id="examDate"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="flex h-10 w-full rounded-md border border-slate-300 bg-white pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>
        
        {error && <p className="text-sm text-rose-500">{error}</p>}
        
        <Button type="submit" fullWidth leftIcon={<Plus size={16} />}>
          Add Subject
        </Button>
      </div>
    </form>
  );
};

export default SubjectForm;