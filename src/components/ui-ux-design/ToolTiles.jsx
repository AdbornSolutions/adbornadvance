import { TOOLS, TOOLS_INTRO } from '../../data/uiuxContent'
import Bento from './Bento'

/* Tools: the two 16:9 cards (Text Animations / Popups) cycle in the big tile; the square ones fill the small tiles. */
const t = (x) => ({ src: x.image, title: x.title, caption: x.text || 'Designed in Figma, built to scale' })

export default function ToolTiles() {
  const wide = TOOLS.filter((x) => x.ratio === '16 / 9')
  const square = TOOLS.filter((x) => x.ratio !== '16 / 9')
  return (
    <Bento
      title={TOOLS_INTRO.title}
      text={TOOLS_INTRO.text}
      minH="33vh"
      big={wide.map(t)}
      bigInset="video"
      right={[[t(square[0])], square.slice(1).map(t)]}
    />
  )
}
