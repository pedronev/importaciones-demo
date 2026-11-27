// Configuración de Tailwind (paleta y tipografías de los diseños de UX Pilot)
tailwind.config = {
  theme: {
    extend: {
      colors: {
        paper: '#F7F6F2',
        sheet: '#FBFAF7',
        ink: '#1C1E20',
        muted: '#6E7174',
        line: '#E4E2DC',
        soft: '#EFEDE8',
        forest: { DEFAULT: '#1F4A3A', dark: '#163829', tint: '#E8EFEB' }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif']
      }
    }
  }
};
