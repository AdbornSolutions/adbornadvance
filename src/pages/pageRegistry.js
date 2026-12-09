import GraphicPage from '../components/graphic/GraphicPage'
import UiUxPage from '../components/ui-ux-design/UiUxPage'



// slug → custom page component. Slugs not listed here use the generic ServicePage.
export const pageRegistry = {
  'graphic-design': GraphicPage,
  'ui-ux-design': UiUxPage,
}
