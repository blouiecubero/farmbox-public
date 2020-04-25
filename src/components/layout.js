import React from "react"
import PropTypes from "prop-types"
import { useStaticQuery, graphql } from "gatsby"
import { connect } from "react-redux"
import MobileSideBarMenu from "./sidebar-content/menu"
import BasketMenu from "./sidebar-content/basket"
import OrderTakerMenu from "./sidebar-content/order-taker"
import _ from "lodash"
import { rem } from "../utils/style-functions"

import styled from "styled-components"
import Header from "./header"

/**
 * OpacityLayer - This Component darkens the screen when a 
 * sidebar is opened.
 */

const OpacityLayer = styled.div`
  background: black;
  opacity: ${({ show }) => (show ? "0.75" : "0")};
  position: fixed;
  height: 100vh;
  width: ${({ show }) => (show ? "100vw" : "0")};
  z-index: 1;
  transition: opacity 0.3s ease-in-out;
  -webkit-transition: opacity 0.3s ease-in-out;
`

/**
 * Layout - This component is responsible for housing the 
 * common components across all pages. Such as Navbar and
 * Sidebars.
 */

const Layout = ({ children, somethingIsOpen }) => {
  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)
  return (
    <>
      <div>
        <MobileSideBarMenu />
        <BasketMenu />
        <OrderTakerMenu data={data} />
      </div>
      <OpacityLayer show={somethingIsOpen} />

      <div>
        <Header siteTitle={data.site.siteMetadata.title} />

        <div>
          <main style={{paddingTop: `${rem(65)}`}}>{children}</main>
          {/* <footer>
          © {new Date().getFullYear()}, Built with
          {` `}
          <a href="https://www.gatsbyjs.org">Gatsby</a>
        </footer> */}
        </div>
      </div>
    </>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

/**
 * mapStateToProps for Layout: Checks controls props if something is open 
 * to trigger opacity in the screen.
 * 
 * How it works: the controls contains the toggle controls such as openMenu || openBasket.
 * Whenever one of them are open, somethingIsOpen prop sets its value to true. Which triggers
 * the opacity layer to darken itself.
 */

const mapStateToProps = ({ controls }) => {
  let somethingIsOpen = false;

  if (_.includes(Object.values(controls),true)) {
    somethingIsOpen = true;
  }
  return { somethingIsOpen }
}

export default connect(mapStateToProps)(Layout)
