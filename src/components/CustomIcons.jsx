/**
 * CustomIcons.jsx — All custom image-based icons.
 *
 * Two-tone palette: gold primary (#c9a84c) + slate secondary (#8b95a5).
 * CSS filter pipeline strips original colors → unified warm-gold tone.
 */
const ICON_FILTER =
  "grayscale(1) sepia(1) saturate(0.7) hue-rotate(5deg) brightness(1.08) contrast(1.05)";

function ImgIcon({ src, size = 32, alt = "", style = {} }) {
  return (
    <img src={src} alt={alt} width={size} height={size}
      style={{ objectFit:"contain", display:"block", flexShrink:0, filter:ICON_FILTER, ...style }} />
  );
}

export function StrengthsIcon({ size = 36, style })    { return <ImgIcon src="/icons/strengths.png"      size={size} alt="Strengths" style={style} />; }
export function ProjectIdeasIcon({ size = 36, style }) { return <ImgIcon src="/icons/project-ideas.png"  size={size} alt="Projects"  style={style} />; }
export function StudyGuideIcon({ size = 36, style })   { return <ImgIcon src="/icons/study-guide.png"    size={size} alt="Study"     style={style} />; }
export function FlashcardsIcon({ size = 36, style })   { return <ImgIcon src="/icons/flashcards-new.png" size={size} alt="Cards"     style={style} />; }
export function FreeStudyIcon({ size = 36, style })    { return <ImgIcon src="/icons/free-study.png"     size={size} alt="Free Study"  style={style} />; }
export function TimedBlitzIcon({ size = 36, style })   { return <ImgIcon src="/icons/timed-blitz.png"    size={size} alt="Timed Blitz" style={style} />; }
export function DrillModeIcon({ size = 36, style })    { return <ImgIcon src="/icons/drill-mode.png"     size={size} alt="Drill Mode"  style={style} />; }
