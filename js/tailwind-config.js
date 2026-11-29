tailwind.config = {
  theme: {
    extend: {
      colors: {
        bloom: {
          primary: '#8E2C57',
          'primary-hover': '#752246',
          'primary-subtle': '#F3D2DF',
          secondary: '#E8799A',
          'secondary-soft': '#F7D6E0',
          'secondary-light': '#FDF2F5',
          cream: '#FFF9F5',
          canvas: '#FFF8F8',
          surface: '#FFFFFF',
          heading: '#2D1520',
          body: '#4A3A41',
          muted: '#7E6B74',
          subtle: '#A3929A',
          border: '#F3E4E8',
          'border-medium': '#E8D3DB',
          sage: '#5A7D69',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        'bloom-lg': '16px',
        'bloom-xl': '24px',
      },
      boxShadow: {
        'bloom-subtle': '0 4px 20px -2px rgba(142, 44, 87, 0.05)',
        'bloom-dropdown': '0 12px 32px -4px rgba(142, 44, 87, 0.1)',
      }
    }
  }
};