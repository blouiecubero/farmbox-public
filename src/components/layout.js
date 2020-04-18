import React from "react"
import PropTypes from "prop-types"
import { useStaticQuery, graphql } from "gatsby"
import { connect } from "react-redux"

import SideBarPortal from "../utils/portals/sidebar-portal"
import SideBar from "../utils/sidebar"
import MobileSideBarMenu from "./sidebar-content/menu"

import styled from "styled-components"

import Header from "./header"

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

const Layout = ({ children, controls }) => {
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
      <SideBarPortal>
        <SideBar>
          <MobileSideBarMenu />
        </SideBar>
      </SideBarPortal>
      <OpacityLayer show={controls.openSideBar} />
      <div>
        <Header siteTitle={data.site.siteMetadata.title} />

        <div>
          <main>{children}</main>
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

const mapStateToProps = ({ controls }) => {
  return { controls }
}

export default connect(mapStateToProps)(Layout)
