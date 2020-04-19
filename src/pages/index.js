import React from 'react';
import { graphql } from 'gatsby';
import { Router, Link } from '@reach/router';
import ProductPage from './products';

import Layout from '../components/layout';

const IndexPage = ({ data }) => {
    return (
        <Router>
            <Layout path="/" data={data} />
            <ProductPage path='/products/:productName' data={data} />
        </Router>
)
}
export default IndexPage;


export const query = graphql`
  query list {
    products {
      listProductss{
        items {
          ProductName
          GroupingType
          Weight
          Unit
          Size
          Price
          ImageUrl
          Category
        }
      }
    }
  }
`;