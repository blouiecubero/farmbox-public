import React from "react"
import { graphql, StaticQuery } from "gatsby"
import Img from "gatsby-image"

const Image = ({ onClick=() => {}, imageName, alt, width = "50px", height = "50px", borderRadius="0px", margin="none"} ) => (
  <StaticQuery
    query={graphql`
      query {
        images: allFile {
          edges {
            node {
              relativePath
              name
              childImageSharp {
                sizes(maxWidth: 600) {
                  ...GatsbyImageSharpSizes
                }
              }
            }
          }
        }
      }
    `}
    render={data => {
      const image = data.images.edges.find(n => {
        return n.node.relativePath.includes(imageName)
      })
      if (!image) {
        return null
      }

      const imageSizes = image.node.childImageSharp.sizes
      return (
        <div style={{margin}} onClick={() => {onClick()}}>
        <Img
          style={{ width, height,  borderRadius, margin }}
          alt={alt}
          sizes={imageSizes}
          
        />
        </div>
      )
    }}
  />
)

export default Image
