import React, { useState, useEffect } from "react"
import Amplify from 'aws-amplify'
import { connect } from "react-redux"
import Layout from "../components/layout"
import SEO from "../components/seo"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../utils/device-sizes"
import {
  rem,
  column,
  getGap,
} from "../utils/style-functions"
import {PitchBlock,ShowCategories} from "../components/pages/main"
import config from '../aws-exports'
import { populateProducts } from "../state/products/products-actions"
import { getProducts } from "../api/products"

Amplify.configure(config)


const Banner = styled.div`
  background: rgba(255, 122, 0, 0.05);
  width: 100%;
  padding: ${rem(24)};
`

const BannerHeader = styled.h1`
  font-size: ${rem(24)};
  text-align: center;
  color: black;
  font-weight: 800;
  line-height: ${rem(36)};

  @media ${device("min", "laptop")} {
    font-size: ${rem(56)};
    width: ${rem(678)};
    display: flex;
    margin: ${rem(48)} auto;
    line-height: ${rem(72)};
  }
`

const HomePageBody = styled.div`
  display: grid;
  grid-template-columns: repeat(${column("mobile")}, 1fr);
  grid-column-gap: ${getGap("mobile")};

  margin: 0 ${rem(16)};
  padding: ${rem(12)} 0;

  @media ${device("min", "laptop")} {
    grid-template-columns: repeat(${column("desktop")}, 1fr);
    grid-column-gap: ${getGap("desktop")};
    margin: 0 ${rem(54)};
  }

  @media ${device("min", "laptopL")} {
    margin: 0 ${rem(264)};
  }
`

const IndexPage = ({ products = [],  populateProducts }) => {

  useEffect(() => {
    async function fetchProducts () {
      let products = await getProducts()
      populateProducts(products)
    }

    if (!products.products) { fetchProducts()}

  }, [])
  
  return (
    <Layout>
      <SEO title="FarmBox" />

      <Banner>
        <BannerHeader>Farm-to-table fruits at your doorstep</BannerHeader>
        <MobileMenu>
          <PitchBlock />
        </MobileMenu>
        <DesktopMenu>
          <PitchBlock />
        </DesktopMenu>
      </Banner>
      <HomePageBody>
        <ShowCategories products={products.products} />
      </HomePageBody>
    </Layout>
  )
}

const mapStateToProps = ({products}) => {
  return { products }
}

export default connect(mapStateToProps, { populateProducts })(IndexPage)
