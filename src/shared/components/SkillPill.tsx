import React from 'react'

type Props = {
  label: string
  icon?: string
}

function FallbackIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-skyBlue"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9 9h6v6H9z" />
    </svg>
  )
}

const SkillPill: React.FC<Props> = ({ label, icon }) => {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-mutedMediumBlue/30 bg-midnightBlue/30 px-3 py-2 text-sm font-medium text-frostWhite transition-colors hover:border-skyBlue/40 hover:bg-midnightBlue/45">
      {icon ? (
        <img src={icon} alt={`${label} icon`} className="h-5 w-5 rounded-sm object-contain" />
      ) : (
        <FallbackIcon />
      )}
      <span>{label}</span>
    </div>
  )
}

export default SkillPill
