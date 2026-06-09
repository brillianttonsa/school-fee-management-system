interface ProfileHeroCardProps {
  student: any;
  admissionDate: string;
}

export const ProfileHeroCard = ({ student, admissionDate }: ProfileHeroCardProps) => {
  const colors = [
    'from-indigo-500 to-blue-600', 'from-violet-500 to-purple-600',
    'from-emerald-500 to-teal-600', 'from-rose-500 to-pink-600',
    'from-amber-500 to-orange-600', 'from-sky-500 to-cyan-600',
  ];
  const heroColor = colors[(student.firstName.charCodeAt(0) ?? 0) % colors.length];

  return (
    <div className={`bg-gradient-to-br ${heroColor} rounded-2xl shadow-lg text-white overflow-x-auto`}>
      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0 backdrop-blur-xs">
            <span className="text-3xl font-bold">
              {student.firstName[0]}{student.lastName[0]}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {student.firstName} {student.lastName}
            </h1>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full font-semibold">
                #{student.admissionNumber}
              </span>
              <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
                student.status === 'active' ? 'bg-emerald-400/30 text-emerald-100' : 'bg-amber-400/30 text-amber-100'
              }`}>
                {student.status}
              </span>
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full font-semibold">
                {student.studentType === 'day' ? '🏠 Day Scholar' : '🏢 Boarding'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-1">Class</p>
            <p className="text-sm font-bold capitalize">{student.classLevel.replace('-', ' ')}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-1">Admitted</p>
            <p className="text-sm font-bold">{admissionDate}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-1">City / Location</p>
            <p className="text-sm font-bold">{student.city}</p>
          </div>
        </div>
      </div>
    </div>
  );
};