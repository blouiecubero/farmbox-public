import Typography from "typography"

const typography = new Typography({
  baseFontSize: "12px",
  headerFontFamily: [
    "Muli",
    "sans-serif",
  ],
  bodyFontFamily: ["Muli", "sans-serif"],
  googleFonts: [
      {
          name: 'Muli',
          styles: [
            '200',
            '300',
            '400',
            '500',
            '600',
            '700',
            
          ],
      }
  ]
})
export default typography
