import careersDoorLandscape from '../../assets/images/careers-door-landscape.png'

/** Supplied door landscape — shown as-is (no color filters). */
export function CareersDoorIllustration() {
  return (
    <div className="careers-door-art" aria-hidden>
      <img
        className="careers-door-art__scene"
        src={careersDoorLandscape}
        alt=""
        width={1024}
        height={1024}
        decoding="async"
        fetchPriority="high"
        draggable={false}
      />
      <div className="careers-door-art__door-hinge">
        <img
          className="careers-door-art__door"
          src={careersDoorLandscape}
          alt=""
          width={1024}
          height={1024}
          decoding="async"
          aria-hidden
        />
      </div>
    </div>
  )
}