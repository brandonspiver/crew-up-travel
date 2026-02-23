type Props = {
  pretitle: string;
  title: string;
  subtitle?: string;
};

export function SectionTitle({ pretitle, title, subtitle }: Props) {
  return (
    <div className="text-center mb-12">
      <div className="pretitle mb-4">{pretitle}</div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-4 font-serif">
        {title}
      </h2>
      <div className="divider-center" />
      {subtitle ? (
        <p className="mt-6 text-text-light max-w-3xl mx-auto leading-relaxed">{subtitle}</p>
      ) : null}
    </div>
  );
}
