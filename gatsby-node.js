/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/node-apis/
 */

// You can delete this file if you're not using it

// Implement the Gatsby API “onCreatePage”. This is
// called after every page is created.

// WIP: will change for the checkout page
const path = require("path");

exports.onCreatePage = async ({ page, actions }) => {
  const { createPage } = actions;
  const productDetailPage = path.resolve('./src/pages/products.js');

  // Only update the `/products` page.
  if (page.path.match(/^\/products/)) {
    // page.matchPath is a special key that's used for matching pages
    // with corresponding routes only on the client.

    // Update the page.
    createPage({
      path: "/products/", 
      matchPath: "/products/*", 
      component: productDetailPage
    });
  }
  
}