interface StatsCardProps {
  label: string;
  value: string | number;
  variant?: 'default' | 'dark';
}

export default function StatsCard({ label, value, variant = 'default' }: StatsCardProps) {
  const bgColor = variant === 'dark' ? 'bg-gray-800' : 'bg-white';
  const labelColor = variant === 'dark' ? 'text-gray-400' : 'text-gray-600';
  const valueColor = variant === 'dark' ? 'text-[#facc15]' : 'text-[#1f2937]';

  return (
    <div className={`${bgColor} rounded-xl p-4 shadow-sm`}>
      <p className={`text-xs ${labelColor} mb-1`}>{label}</p>
      <p className={`text-2xl ${valueColor}`}>{value}</p>
    </div>
  );
}
