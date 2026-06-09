import { useState } from 'react';
import { Search } from 'lucide-react';
import { MOCK_STUDENTS } from '../MOCK_DATA/STUDENTS';

// Clean Modular Imports
import { StudentsListHeader } from '../components/admission/studentList/StudentsListHeader';
import { SummaryCards } from '../components/admission/studentList/SummaryCards';
import { DropdownFilter } from '../components/admission/studentList/DropdownFilter';
import { StudentRow } from '../components/admission/studentList/StudentRow';

export const StudentsList = () => {
  const [search, setSearch]       = useState('');
  const [statusFilter, setStatus] = useState<'all'|'active'|'inactive'>('all');
  const [typeFilter, setType]     = useState<'all'|'day'|'boarding'>('all');
  const [genderFilter, setGender] = useState<'all'|'male'|'female'>('all');

  // Unified Filtering Arrays logic
  const filtered = MOCK_STUDENTS.filter((s) => {
    const q = search.toLowerCase();
    const matchQ = !q || `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) || s.admissionNumber.toLowerCase().includes(q) || s.classLevel.toLowerCase().includes(q);
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    const matchType   = typeFilter   === 'all' || s.studentType === typeFilter;
    const matchGender = genderFilter === 'all' || s.gender === genderFilter;
    return matchQ && matchStatus && matchType && matchGender;
  });

  /* ─── CSV Downloader Engine ─── */
  const handleExportCSV = () => {
    const headers = ['Admission No','First Name','Last Name','Gender','Class','Type','Status'];
    const rows = filtered.map((s) => [s.admissionNumber, s.firstName, s.lastName, s.gender, s.classLevel, s.studentType, s.status]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = `students_directory_${new Date().toISOString().slice(0,10)}.csv`;
    a.click(); URL.revokeObjectURL(url);
  };

  const avatarColors = ['bg-indigo-500','bg-violet-500','bg-emerald-500','bg-rose-500','bg-amber-500','bg-sky-500'];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      
      {/* 1. Header Layout */}
      <StudentsListHeader onExportCSV={handleExportCSV} />

      {/* 2. Top Analytics Summary Panels Row */}
      <SummaryCards filteredStudents={filtered} rawStudentsCount={MOCK_STUDENTS.length} />

      {/* 3. Dropdowns Toolbar Component Layout */}
      <div className="flex flex-wrap items-center gap-3 bg-white p-3 rounded-2xl border border-slate-100 shadow-xs mb-6">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student profiles..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white transition-all"
          />
        </div>

        <DropdownFilter label="Status" value={statusFilter} onChange={setStatus} options={[{ value: 'all', label: 'All' }, { value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]} />
        <DropdownFilter label="Type" value={typeFilter} onChange={setType} options={[{ value: 'all', label: 'All' }, { value: 'day', label: 'Day' }, { value: 'boarding', label: 'Boarding' }]} />
        <DropdownFilter label="Gender" value={genderFilter} onChange={setGender} options={[{ value: 'all', label: 'All' }, { value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }]} />
      </div>

      {/* 4. Streamlined Table Grid */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-x-auto overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400">
            <tr>
              <th className="px-6 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Student</th>
              <th className="px-6 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Class</th>
              <th className="px-6 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Type</th>
              <th className="px-6 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Status</th>
              <th className="px-6 py-3 text-right text-[10px] font-bold uppercase tracking-widest">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((student) => (
              <StudentRow 
                key={student.id} 
                student={student} 
                avatarColor={avatarColors[(student.firstName.charCodeAt(0)) % avatarColors.length]}
                onViewProfile={(s) => window.location.href = `/admission/student/${s.id}`}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};