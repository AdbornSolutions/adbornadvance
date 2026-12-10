import GraphicPage from '../components/graphic/GraphicPage'
import UiUxPage from '../components/ui-ux-design/UiUxPage'
import SeoPage from '../components/seo/SeoPage'
import VideoEditingPage from '../components/video-editing/VideoEditingPage'
import MetaAdsPage from '../components/meta-ads/MetaAdsPage'

// slug → custom page component. Slugs not listed here use the generic ServicePage.
export const pageRegistry = {
  'graphic-design': GraphicPage,
  'ui-ux-design': UiUxPage,
  'seo': SeoPage,
  'video-editing': VideoEditingPage,
  'meta-ads': MetaAdsPage,
}
