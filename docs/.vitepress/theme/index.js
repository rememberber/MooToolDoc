import DefaultTheme from 'vitepress/theme'
import EditionChooser from './components/EditionChooser.vue'
import ProductGallery from './components/ProductGallery.vue'
import GuideGrid from './components/GuideGrid.vue'
import ReleaseList from './components/ReleaseList.vue'
import './custom.css'
import './blur.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('EditionChooser', EditionChooser)
    app.component('ProductGallery', ProductGallery)
    app.component('GuideGrid', GuideGrid)
    app.component('ReleaseList', ReleaseList)
  }
}
