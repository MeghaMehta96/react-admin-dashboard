import clsx from 'clsx';

const COLOR_MAP = {
  blue: 'bg-blue-50 border-blue-100',
  green: 'bg-green-50 border-green-100',
  purple: 'bg-purple-50 border-purple-100',
  orange: 'bg-orange-50 border-orange-100'
};

export default function StatsCard({ title, value, icon, color = 'blue' }) {
  return (
    <div className={clsx('rounded-lg border p-5 flex items-center gap-4', COLOR_MAP[color])}>
      <div className="p-2 bg-white rounded-md shadow-sm">{icon}</div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value.toLocaleString()}</p>
      </div>
    </div>
  );
}
