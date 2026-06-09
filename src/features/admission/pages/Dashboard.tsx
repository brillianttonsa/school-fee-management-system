import { useNavigate } from 'react-router-dom';
import { Users, UserPlus, BookOpen, Home, Building2, CheckCircle, AlertCircle, ArrowRight, Calendar, Award, BarChart3 } from 'lucide-react';
import { MOCK_STUDENTS } from '../MOCK_DATA/STUDENTS';

// Clean Modular Core Sub-Component Imports
import { StatCard } from '../components/admission/dashboard/StatCard';
import { StudentRow } from '../components/admission/dashboard/StudentRow';
import { ClassBar } from '../components/admission/dashboard/ClassBar';

export const Dashboard = () => {
  const navigate = useNavigate();
  const students = MOCK_STUDENTS;

  // Compute Analytic Snapshot Metrics
  const total = students.length;
  const active = students.filter((s) => s.status === 'active').length;
  const inactive = students.filter((s) => s.status === 'inactive').length;
  const dayScholars = students.filter((s) => s.studentType === 'day').length;
  const boarders = students.filter((s) => s.studentType === 'boarding').length;
  const male = students.filter((s) => s.gender === 'male').length;
  const female = students.filter((s) => s.gender === 'female').length;

  // Class Volume Distribution Reducer
  const classCounts = students.reduce<Record<string, number>>((acc, s) => {
    acc[s.classLevel] = (acc[s.classLevel] ?? 0) + 1;
    return acc;
  }, {});

  const topClasses = Object.entries(classCounts)
    .sort((a, b) => b - a)
    .slice(0, 6);

  const classBgColors = [
    'bg-indigo-500', 'bg-violet-500', 'bg-blue-500',
    'bg-emerald-500', 'bg-amber-500', 'bg-rose-500',
  ];

  // Sort and isolate chronological additions
  const recent = [...students]
    .sort((a, b) => new Date(b.admissionDate).getTime() - new Date(a.admissionDate).getTime())
    .slice(0, 5);

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5 flex items-center gap-1.5">
            <Calendar size={13} /> {today}
          </p>
        </div>
        <button
          onClick={() => navigate('/admission/form')}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all active:scale-95 w-fit shadow-xs shadow-indigo-200 cursor-pointer"
        >
          <UserPlus size={16} /> Admit New Student
        </button>
      </div>

      {/* Numerical Data Analytics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        <StatCard label="Total Students" value={total} icon={Users} color="indigo" />
        <StatCard label="Active" value={active} icon={CheckCircle} color="emerald" sub={`${total > 0 ? Math.round((active / total) * 100) : 0}% of total`} />
        <StatCard label="Inactive" value={inactive} icon={AlertCircle} color="rose" sub={`${total > 0 ? Math.round((inactive / total) * 100) : 0}% of total`} />
        <StatCard label="Day Scholars" value={dayScholars} icon={Home} color="blue" sub={`${total > 0 ? Math.round((dayScholars / total) * 100) : 0}% of total`} />
        <StatCard label="Boarders" value={boarders} icon={Building2} color="violet" sub={`${total > 0 ? Math.round((boarders / total) * 100) : 0}% of total`} />
        <StatCard label="Classes" value={Object.keys(classCounts).length} icon={BookOpen} color="amber" sub="active class levels" />
      </div>

      {/* Main Structural Visual Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        
        {/* Recent Admissions Dynamic Pipeline */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Users size={15} className="text-indigo-600" />
              </div>
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Recent Admissions</h3>
            </div>
            <button
              onClick={() => navigate('/admission/students')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors cursor-pointer"
            >
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div className="p-2">
            {recent.map((s) => (
              <StudentRow key={s.id} student={s} onClick={() => navigate(`/admission/student/${s.id}`)} />
            ))}
          </div>
        </div>

        {/* Gender Breakdown and Scholar Stratification Panel */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
            <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center">
              <Award size={15} className="text-violet-600" />
            </div>
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Gender Split</h3>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-center mb-6">
              <div className="relative w-32 h-32">
                <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3.2" />
                  <circle
                    cx="18" cy="18" r="15.9" fill="none"
                    stroke="#6366f1" strokeWidth="3.2"
                    strokeDasharray={`${total > 0 ? (male / total) * 100 : 0} 100`}
                    strokeLinecap="round"
                  />
                  <circle
                    cx="18" cy="18" r="15.9" fill="none"
                    stroke="#a78bfa" strokeWidth="3.2"
                    strokeDasharray={`${total > 0 ? (female / total) * 100 : 0} 100`}
                    strokeDashoffset={`${total > 0 ? -((male / total) * 100) : 0}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-xl font-bold text-slate-800">{total}</p>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Total</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-indigo-500" />
                  <span className="text-sm text-slate-600 font-medium">Male</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-slate-800">{male}</span>
                  <span className="text-xs text-slate-400 ml-1">({total > 0 ? Math.round((male / total) * 100) : 0}%)</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-violet-400" />
                  <span className="text-sm text-slate-600 font-medium">Female</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-slate-800">{female}</span>
                  <span className="text-xs text-slate-400 ml-1">({total > 0 ? Math.round((female / total) * 100) : 0}%)</span>
                </div>
              </div>
            </div>

            {/* Academic Enrollment Type Breakdown */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Student Type</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 font-medium flex items-center gap-2">
                    <Home size={13} className="text-blue-500" /> Day Scholars
                  </span>
                  <span className="font-bold text-slate-800">{dayScholars}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-2 bg-blue-400 rounded-full" style={{ width: `${total > 0 ? (dayScholars / total) * 100 : 0}%` }} />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 font-medium flex items-center gap-2">
                    <Building2 size={13} className="text-violet-500" /> Boarding
                  </span>
                  <span className="font-bold text-slate-800">{boarders}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-2 bg-violet-400 rounded-full" style={{ width: `${total > 0 ? (boarders / total) * 100 : 0}%` }} />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Class Level Allocation Metrics */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <BarChart3 size={15} className="text-blue-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Class Distribution</h3>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4">
          {topClasses.map(([cls, count], i) => (
            <ClassBar
              key={cls}
              label={cls}
              count={count}
              total={total}
              color={classBgColors[i % classBgColors.length]}
            />
          ))}
        </div>
      </div>

    </div>
  );
};