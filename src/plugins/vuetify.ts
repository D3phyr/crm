import 'vuetify/styles' // Import Vuetify styles
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#007BFF',
          secondary: '#676767',
          accent: '#82B1FF',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107',
          foreground: '#FFFFFF',
          text: '#252525',
          gray: '#90A0B7',
          navbar: '#FFFFFF',
          background: '#ffffff',
          pageBackground: '#F1F2F6',
          disabled: '#C2CFE0',
          textDefault: '#000000',
          cardBackground: '#FFFFFF',
          gradient1: '#fafafa',
          gradient2: '#ededed',
          lightBlue: '#EDF5FD',
          mainBlue: '#4E9EEE',
          activeBlue: '#3E7EBE',
          lightGray: '#F1F2F6',
          tableStroke: '#D3D3D3',
          redLightHover: `#FBE4E2`,
          foregroundIcons: '#9D9FA2',
          scrollTrack: '#EBEBEB',
          buttonBorder: '#DBE5EE',
          scrollBarThumb: '#C1C1C1',
          pivotHeader: '#F8FAFC',
          pivotBackground: '#252525',
          grayDark: '#808080',
        },
      },
      dark: {
        colors: {
          primary: '#3B77B3',
          secondary: '#BDBDBD',
          accent: '#82B1FF',
          error: '#FF5252',
          info: '#2196F3',
          gray: '#90A0B7',
          disabled: '#90A0B7',
          success: '#4CAF50',
          warning: '#FFC107',
          background: '#252525',
          foreground: '#252525',
          text: '#E9E9E9',
          pageBackground: '#191919',
          textDefault: '#E9E9E9',
          cardBackground: '#1E1E1E',
          gradient1: '#1d1d1d',
          gradient2: '#333333',
          lightBlue: '#363b40',
          mainBlue: '#4E9EEE',
          activeBlue: '#4E9EEE',
          lightGray: '#303030',
          tableStroke: '#3A3A3A',
          redLightHover: `#FBE4E2`,
          foregroundIcons: '#A1ABB3',
          scrollTrack: '#515151',
          buttonBorder: '#515151',
          scrollBarThumb: '#747474',
          pivotHeader: '#3A3A3A',
          pivotBackground: '#252525',
          grayDark: '#808080',
        },
      },
    },
  },

  // defaults: {
  //   VBtn: {
  //     variant: 'flat',
  //   },
  //   VCard: {
  //     elevation: 4,
  //   },
  // },
  // display: {
  //   mobileBreakpoint: 'sm',
  //   thresholds: {
  //     xs: 0,
  //     sm: 600,
  //     md: 960,
  //     lg: 1280,
  //     xl: 1920,
  //   },
  // },
})
