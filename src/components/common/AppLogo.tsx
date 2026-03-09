interface AppLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'dark';
}

export default function AppLogo({ size = 'md', variant = 'default' }: AppLogoProps) {
  const sizes = {
    sm: 'w-8 h-8 text-base',
    md: 'w-12 h-12 text-2xl',
    lg: 'w-24 h-24 text-4xl',
    xl: 'w-32 h-32 text-6xl'
  };

  const bgColor = variant === 'dark' ? 'bg-[#1f2937]' : 'bg-[#facc15]';
  const textColor = variant === 'dark' ? 'text-[#facc15]' : 'text-[#1f2937]';

  return (
    <div className={`${bgColor} rounded-3xl flex items-center justify-center shadow-lg ${sizes[size]}`}>
      <span className={textColor}>AD</span>
    </div>
  );
}
