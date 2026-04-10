import useDictionary from './modules/dictionary.js'
import useScreenPageStore from './modules/screenPage.js'
import useScreenPopWindowStore from './modules/screenPopWindow.js'
const useStore = () => ({
  storeScreenPopWindowData: useScreenPopWindowStore(),
  screen: useScreenPageStore(),
  storeDictionary: useDictionary()
})
export default useStore
