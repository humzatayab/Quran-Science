/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          light: '#FAFAF8',
          dark: '#121614',
          sepia: '#F6F1E7',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#1A211D',
          sepia: '#EDE5D4',
        },
        surfaceElevated: {
          light: '#F4F4F0',
          dark: '#222B26',
          sepia: '#E4DAC5',
        },
        border: {
          light: '#E6E5DF',
          dark: '#2A3630',
          sepia: '#DDD1BD',
        },
        text: {
          light: '#1A1A1A',
          dark: '#EAEAEA',
          sepia: '#3D3328',
          mutedLight: '#65676B',
          mutedDark: '#9BA39E',
          mutedSepia: '#706050',
        },
        brand: {
          green: '#1F5C4D',
          greenHover: '#18473C',
          greenLight: '#E8F1EE',
          gold: '#B8964B',
          goldHover: '#9E803E',
          goldLight: '#FDF7EB',
        },
      },
      fontFamily: {
        arabic: ['Amiri', 'Scheherazade New', 'serif'],
        urdu: ['"Noto Nastaliq Urdu"', '"Jameel Noori Nastaleeq"', '"Noto Sans Arabic"', 'serif'],
        urduJameel: ['"Jameel Noori Nastaleeq"', '"Noto Nastaliq Urdu"', 'serif'],
        urduNoto: ['"Noto Nastaliq Urdu"', 'serif'],
        urduClean: ['"Noto Sans Arabic"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'card': '12px',
      },
    },
  },
  plugins: [],
}
