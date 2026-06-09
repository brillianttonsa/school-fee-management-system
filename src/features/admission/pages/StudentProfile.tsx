import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, BookOpen, MapPin, Users, AlertTriangle, CheckCircle } from 'lucide-react';
import { MOCK_STUDENTS } from '../MOCK_DATA/STUDENTS';

// Modular Component Assemblies
import { ProfileHeader } from '../components/admission/profile/ProfileHeader';
import { ProfileHeroCard } from '../components/admission/profile/ProfileHeroCard';
import { ProfileSectionCard, InfoPair } from '../components/admission/profile/ProfileSectionCard';
import { GuardianCard } from '../components/admission/profile/GuardianCard'; 

/* ─── Isolated Danger Modal View ─── */
const DeleteModal = ({ name, onConfirm, onCancel }: { name: string; onConfirm: () => void; onCancel: () => void }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs px-4">
    <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 animate-in fade-in zoom-in-95 duration-150">
      <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertTriangle size={24} className="text-rose-500" />
      </div>
      <h3 className="text-base font-bold text-slate-800 text-center mb-2">Remove Student?</h3>
      <p className="text-sm text-slate-500 text-center mb-6">
        This will permanently delete <strong>{name}</strong>'s record. This action cannot be reverted.
      </p>
      <div className="flex gap-3">
        <button onClick={onCancel} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-all cursor-pointer">
          Cancel
        </button>
        <button onClick={onConfirm} className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 transition-all cursor-pointer">
          Yes, Delete
        </button>
      </div>
    </div>
  </div>
);

export const StudentProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const student = MOCK_STUDENTS.find((s) => s.id === id) ?? null;

  const handleDelete = () => {
    setDeleted(true);
    setTimeout(() => navigate('/admission/students'), 1200);
  };

  if (deleted) return (
    <div className="flex-1 flex items-center justify-center p-8 min-h-[400px]">
      <div className="flex flex-col items-center gap-3">
        <CheckCircle size={40} className="text-emerald-500 animate-bounce" />
        <p className="text-sm font-semibold text-slate-600">Student removed. Redirecting…</p>
      </div>
    </div>
  );

  if (!student) return (
    <div className="flex-1 flex items-center justify-center p-8 min-h-[400px]">
      <div className="bg-white rounded-2xl shadow-sm border border-rose-100 p-8 max-w-sm w-full text-center">
        <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={24} className="text-rose-500" />
        </div>
        <p className="font-bold text-slate-800 mb-4">Student record missing</p>
        <button onClick={() => navigate('/admission/students')} className="px-6 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-all cursor-pointer">
          Back to Students
        </button>
      </div>
    </div>
  );

  const admissionDate = new Date(student.admissionDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const dob = new Date(student.dateOfBirth).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  
  const guardians: any[] = (student as any).additionalGuardians
    ? [student.guardian, ...(student as any).additionalGuardians].filter(Boolean)
    : student.guardian ? [student.guardian] : [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      {showDeleteModal && (
        <DeleteModal 
          name={`${student.firstName} ${student.lastName}`} 
          onConfirm={handleDelete} 
          onCancel={() => setShowDeleteModal(false)} 
        />
      )}

      {/* 1. Header Toolbar Component */}
      <ProfileHeader 
        onBack={() => navigate('/admission/students')} 
        onEdit={() => navigate(`/admission/student/${id}/edit`)} 
        onDeleteClick={() => setShowDeleteModal(true)} 
      />

      <div className="space-y-5">
        {/* 2. Banner Hero Identity */}
        <ProfileHeroCard student={student} admissionDate={admissionDate} />

        {/* 3. Operational Information Grid Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ProfileSectionCard icon={User} title="Personal Details">
            <div className="grid grid-cols-2 gap-4">
              <InfoPair label="First Name" value={student.firstName} />
              <InfoPair label="Last Name" value={student.lastName} />
              <InfoPair label="Gender" value={student.gender} />
              <InfoPair label="Date of Birth" value={dob} />
            </div>
          </ProfileSectionCard>

          <ProfileSectionCard icon={BookOpen} title="Academic Information" accent="violet">
            <div className="grid grid-cols-2 gap-4">
              <InfoPair label="Class Level" value={student.classLevel.replace('-', ' ')} />
              <InfoPair label="Student Type" value={student.studentType === 'day' ? 'Day Scholar' : 'Boarding'} />
              <InfoPair label="Admission Date" value={admissionDate} />
              {(student as any).rollNumber && <InfoPair label="Roll Number" value={(student as any).rollNumber} />}
            </div>
          </ProfileSectionCard>
        </div>

        {/* 4. Geography Block */}
        <ProfileSectionCard icon={MapPin} title="Address Details" accent="blue">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InfoPair label="City / District" value={student.city} />
            {student.postalCode && <InfoPair label="Postal Code" value={student.postalCode} />}
            <div className="sm:col-span-2">
              <InfoPair label="Street Address" value={student.streetAddress} />
            </div>
          </div>
        </ProfileSectionCard>

        {/* 5. Family / Kin Stack */}
        {guardians.length > 0 && (
          <ProfileSectionCard icon={Users} title="Guardians / Next of Kin" accent="emerald">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {guardians.map((g, i) => (
                <GuardianCard key={i} guardian={g} isPrimary={i === 0} />
              ))}
            </div>
          </ProfileSectionCard>
        )}

        {/* 6. System Footprints */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs px-6 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <p className="text-slate-400 font-semibold uppercase tracking-wider mb-1">Record Created</p>
              <p className="text-slate-700 font-medium">{new Date(student.createdAt).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-slate-400 font-semibold uppercase tracking-wider mb-1">Last Updated</p>
              <p className="text-slate-700 font-medium">{new Date(student.updatedAt).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-slate-400 font-semibold uppercase tracking-wider mb-1">Created By</p>
              <p className="text-slate-700 font-medium">{student.createdBy}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};