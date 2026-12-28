// Mörk öppning för undersidorna i hemsidespåret. image ger bilden till höger.
export default function PageHero({ title, lede, note, image, band = "", children }) {
  return (
    <header className={`hwHero hwPageHero ${band}`}>
      <div className="hwInner">
        <h1>{title}</h1>
        <div className={image ? "hwHeroRow" : undefined}>
          <div className="hwHeroText">
            <p>{lede}</p>
            {note ? <p className="hwNote">{note}</p> : null}
            {children}
          </div>
          {image ? (
            <div className="hwHeroShot">
              <img
                src={image.src}
                alt={image.alt}
                width={image.width ?? 1280}
                height={image.height ?? 900}
                style={image.width ? { aspectRatio: `${image.width} / ${image.height}` } : undefined}
              />
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
