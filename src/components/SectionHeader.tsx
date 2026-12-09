interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

const SectionHeader = ({ eyebrow, title, subtitle }: SectionHeaderProps) => (
  <div className="reveal text-center mb-14">
    <p className="font-mono text-xs font-medium tracking-[0.2em] uppercase text-blue-600 dark:text-blue-400 mb-3">
      <span className="text-gray-400 dark:text-gray-500">// </span>{eyebrow}
    </p>
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
      {title}
    </h2>
    {subtitle && (
      <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
        {subtitle}
      </p>
    )}
  </div>
);

export default SectionHeader;
