import { FEATURES, FEATURES_SECTION } from '../../data/uiuxContent'
import { fileName } from './content'
import Bento from './Bento'

/* Core Features: the wide "colour mode" card is the big tile; the other four swap in the two small tiles. */
const f = (x) => ({ src: x.image, title: x.title, caption: fileName(x.image) })

export default function FeatureTiles() {
  const wide = FEATURES.find((x) => x.size === 'wide') ?? FEATURES[0]
  const rest = FEATURES.filter((x) => x !== wide)
  return (
    <Bento
      title={FEATURES_SECTION.eyebrow}
      text={FEATURES_SECTION.subtitle}
      minH="56vh"
      padTop="10vh"
      big={[f(wide)]}
      right={[[f(rest[0]), f(rest[2] ?? rest[0])], [f(rest[1] ?? rest[0]), f(rest[3] ?? rest[1] ?? rest[0])]]}
    />
  )
}
