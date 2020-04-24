import awsmobile from "./src/aws-exports"
import {themeColors} from "./src/utils/theme"
const graphqlUrl = awsmobile.aws_appsync_graphqlEndpoint || process.env["GRAPHQL_ENDPOINT"]
const apiKey = awsmobile.aws_appsync_apiKey || process.env["API_KEY"]

module.exports = {
  siteMetadata: {
    title: `FarmBox`,
    description: `Farm to table Fruits at your Doorstep!`,
    author: `@farmbox`,
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-portal`,
      options: {
        key: 'sidebar-modal',
        id: 'sidebar-modal',        
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `gatsby-starter-default`,
        short_name: `starter`,
        start_url: `/`,
        background_color: `${themeColors.main}`,
        theme_color: `${themeColors.main}`,
        display: `minimal-ui`,
        icon: `src/images/farmbox-logo-mobile.png`, // This path is relative to the root of the site.
      },
    },
    {
      resolve: `gatsby-plugin-typography`,
      options: {
        pathToConfigModule: `src/utils/typography`,
      },
    },
    `gatsby-plugin-styled-components`,
    `babel-preset-gatsby`,
    `gatsby-plugin-lodash`,
    {
      resolve: `gatsby-source-graphql`,
      options: {
        typeName: 'Products',
        fieldName: 'products',
        url: `${graphqlUrl}`,
        headers: {
          'x-api-key': `${apiKey}`
        }
      }
    }
    // this (optional) plugin enables Progressive Web App + Offline functionality
    // To learn more, visit: https://gatsby.dev/offline
    // `gatsby-plugin-offline`,
  ],
}
