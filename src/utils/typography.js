import Typography from "typography"

const typography = new Typography({
  baseFontSize: "18px",
  baseLineHeight: 1.666,
  headerFontFamily: [
    "Muli",
    "sans-serif",
  ],
  bodyFontFamily: ["Muli", "sans-serif"],
  googleFonts: [
      {
          name: 'Muli',
          styles: [
            '700',
          ],
      }
  ]
})
export default typography
