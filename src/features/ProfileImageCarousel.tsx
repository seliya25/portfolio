import { A11y, Autoplay, EffectFade, Keyboard } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'

type ProfileImageCarouselProps = {
  images: string[]
  altPrefix: string
}

export default function ProfileImageCarousel({ images, altPrefix }: ProfileImageCarouselProps) {
  if (images.length === 0) {
    return (
      <div className="grid min-h-80 place-items-center rounded-xl bg-(--color-midnightBlue)/40 p-6">
        <p className="font-montserrat text-sm text-skyBlue">No profile images available.</p>
      </div>
    )
  }

  return (
    <div className="profile-image-carousel mx-auto w-fit overflow-hidden rounded-xl">
      <Swiper
        className="h-112 w-84 sm:h-116 sm:w-88"
        modules={[A11y, Keyboard, Autoplay, EffectFade]}
        slidesPerView={1}
        loop
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1100}
        autoplay={{ delay: 3800, disableOnInteraction: false, pauseOnMouseEnter: true }}
        allowTouchMove={false}
        simulateTouch={false}
        keyboard
        a11y={{ enabled: true }}
      >
        {images.map((imageSrc, index) => (
          <SwiperSlide key={`${imageSrc}-${index}`} className="rounded-lg">
            <img
              src={imageSrc}
              alt={`${altPrefix} ${index + 1}`}
              className="h-full w-full rounded-lg object-contain object-center"
              loading="lazy"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}