import React from "react"
import { Link } from "gatsby"

import Layout from "../components/layout"
import SEO from "../components/seo"
import styled from "styled-components"
import { ArrowDown } from "../utils/icons"
import { MobileMenu, DesktopMenu, device } from "../utils/device-sizes"
import PitchBlock from "../components/pitch-block"
import ShowCategories from "../components/show-categories"

const Banner = styled.div`
  background: rgba(255, 122, 0, 0.05);
  width: 100vw;
  padding: 2rem;

  ${"" /* @media ${device("min", "laptop")} {
    margin: 4.5rem;
  } */}
`

const MultiDropDown = styled.div`
  background: white;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 3rem;
`

const BannerHeader = styled.h1`
  font-size: 2rem;
  text-align: center;
  color: black;
  font-weight: 800;
  line-height: 36px;

  @media ${device("min", "laptop")} {
    font-size: 4.6rem;
    width: 678px;
    display: flex;
    margin: 4rem auto;
    line-height: 72px;
  }
`

const HomePageBody = styled.div`
  padding: 1rem;

  @media ${device("min", "laptop")} {
    padding: 4rem 22rem;
  }
`

const IndexPage = () => (
  <Layout>
    <SEO title="Home" />

    <Banner>
      <BannerHeader>Farm-to-table fruits at your doopstep</BannerHeader>
      <MobileMenu>
        <MultiDropDown>
          <p style={{ margin: "auto 1rem", color: "#AAAAAA" }}>
            Select fruit...
          </p>
          <ArrowDown style={{ margin: "auto 1rem" }} />
        </MultiDropDown>
      </MobileMenu>
      <DesktopMenu>
        <PitchBlock />
      </DesktopMenu>
    </Banner>
    <HomePageBody>
      <MobileMenu>
        <PitchBlock />
      </MobileMenu>
      <ShowCategories />
    </HomePageBody>
  </Layout>
)

export default IndexPage
