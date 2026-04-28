type ProfileBIOProps = {
  name: string
  title: string
  bio: string
  mobileAvatarSrc?: string
}

export default function ProfileBIO({ name, title, bio, mobileAvatarSrc }: ProfileBIOProps) {
  return (
    <div className="space-y-4">
      <p className="font-montserrat text-sm font-medium uppercase tracking-[0.24em] text-skyBlue">
        About me
      </p>
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="relative shrink-0 sm:hidden" aria-hidden="true">
          <span className="absolute inset-0 rounded-full bg-linear-to-br from-skyBlue/45 to-mutedMediumBlue/20 blur-[6px]" />
          <span className="absolute -inset-1 animate-pulse rounded-full border border-skyBlue/25" />
          <div className="relative h-14 w-14 overflow-hidden rounded-full border border-skyBlue/40 bg-(--color-midnightBlue)/70 p-0.5 shadow-[0_8px_24px_rgba(48,81,109,0.45)]">
            {mobileAvatarSrc ? (
              <img src={mobileAvatarSrc} alt={`${name} avatar`} className="h-full w-full rounded-full object-cover" loading="lazy" />
            ) : (
              <div className="grid h-full w-full place-items-center rounded-full bg-steelBlue/35 font-roboto text-lg font-semibold text-frostWhite">
                {name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-skyBlue shadow-[0_0_10px_rgba(179,207,229,0.8)]" />
        </div>

        <h1 className="font-roboto text-3xl font-bold leading-tight text-frostWhite sm:text-4xl lg:text-5xl">
          {name}
        </h1>
      </div>
      <h2 className="font-montserrat text-xl font-semibold text-skyBlue sm:text-2xl">
        {title}
      </h2>
      <p className="font-montserrat text-base leading-8 text-frostWhite/90">{bio}</p>
    </div>
  )
}