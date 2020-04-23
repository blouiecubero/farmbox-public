import React from 'react';
import styled from 'styled-components';
import _ from "lodash"

import ProductCard from './product-card';
import { device } from '../../../utils/device-sizes';
import { rem, setColumns } from '../../../utils/style-functions';
import { CustH3, CustLabel } from '../../../utils/text-styles';


const TitleBlock = styled.div`
  margin: ${rem(12)} 0;
  grid-column: ${setColumns(1, 4)};
	@media ${device('min', 'tablet')} and (${device('max', 'laptop')}) {
	}

	@media ${device('min', 'laptop')} {
    grid-column: ${setColumns(1, 6)};
	}
`;

const CategoriesBlock = styled.div`
  display: block;
  grid-column: 1 / -1;
  margin-top: ${rem(24)};
`;

const ProductContainer = styled.div`
  display: flex;
  overflow-x: scroll;
  @media ${device('min', 'mobileS')} and ${device('max', 'laptop')} {
    overflow-x: auto;

    &::-webkit-scrollbar {
      display: none;
    }
	}
`;

const ShowCategories = ({products}) => {
  const groupedProuct = _.groupBy(products, "Category")

  return (
    <>
      <TitleBlock>
        <div>
          <CustH3>Categories</CustH3>
          <CustLabel>Browse through our selection of fresh fruits!</CustLabel>
        </div>
      </TitleBlock>

      {
        Object.keys(groupedProuct).map(category => {
          const items = groupedProuct[category];
          return (
            <CategoriesBlock key={category}>
              <CustH3>{category}</CustH3>
              <CustLabel>Our high quality selection of {category.toLowerCase()}</CustLabel>
              <ProductContainer>
                {
                  items.map((item, index) => <ProductCard items={items} item={item} key={index} />)
                }
              </ProductContainer>
            </CategoriesBlock>
          )
        })
      }

    </>
  );
}

export default ShowCategories;
