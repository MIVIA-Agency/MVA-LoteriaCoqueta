/** Build: npx tailwindcss@3 -i src/tailwind.css -o public/assets/tailwind.css --minify */
module.exports = {
  content: ['./public/**/*.html', './public/assets/*.js'],
  theme: {
    extend: {
      colors: { cream: '#FFF7EF', plum: '#5A1530', rose: '#C9195C', blush: '#F8CADA', gold: '#D9A441' },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        script: ['Yellowtail', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
};
