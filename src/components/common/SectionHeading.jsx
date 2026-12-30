export default function SectionHeading({ children, lead, className = '' }) {
  return (
    <div className={className}>
      <h2 className="text-[clamp(2.4rem,1.7rem+2.6vw,4rem)] leading-[1.02] font-medium tracking-[-0.01em]">
        {children}
      </h2>
      {lead && <p className="mt-5 max-w-xl text-lg">{lead}</p>}
    </div>
  )
}
