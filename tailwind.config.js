import forms from '@tailwindcss/forms';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 10px 40px rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: [forms]
};
