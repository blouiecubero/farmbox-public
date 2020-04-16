/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.org/docs/use-static-query/
 */

import React, { useState } from "react"
import PropTypes from "prop-types"
import { useStaticQuery, graphql } from "gatsby"

import styled from "styled-components"
import { device } from "../utils/device-sizes"
import {
  rem,
  breakpoints,
  column,
  contentWidth,
  getGap,
} from "../utils/style-functions"


import Header from "./header"
import { SideBar } from "../utils/sidebar"

const OpacityLayer = styled.div`
  background: black;
  opacity: ${({ show }) => (show ? "0.75" : "0")};
  position: fixed;
  height: 100vh;
  width: 100vw;
  z-index: 1;
  transition: opacity 0.3s ease-in-out;
  -webkit-transition: opacity 0.3s ease-in-out;
`

const Layout = ({ children }) => {
  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)

  const [showSideBar, toggleShowSideBar] = useState(false)

  return (
    <>
      <SideBar show={showSideBar} />
      {/* <button
        style={{
          float: "right",
          "z-index": "1000",
          position: "absolute",
          right: 0,
        }}
        onClick={() => toggleShowSideBar(!showSideBar)}
      > */}
        click me!
      </button>
      <OpacityLayer show={showSideBar} />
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

export default Layout
