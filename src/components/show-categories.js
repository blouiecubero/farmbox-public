import React, { useContext } from 'react';
import styled from 'styled-components';

import ProductContext from '../contexts/products.context';
import ProductCard from './product-card';

import { device } from '../utils/device-sizes';
import { rem, setColumns } from '../utils/style-functions';
import { CustH3, CustH4, CustLabel } from '../utils/text-styles';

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
  overflow: hidden;
`;

const ProductContainer = styled.div`
  display: flex;

  @media ${device('min', 'mobileS')} and ${device('max', 'laptop')} {
    overflow-x: auto;

    &::-webkit-scrollbar {
      display: none;
    }
	}
`;

const ShowCategories = () => {
  const products = useContext(ProductContext);
  return (
    <>
      <TitleBlock>
        <div>
          <CustH3>Categories</CustH3>
          <CustLabel>Browse through our selection of fresh fruits!</CustLabel>
        </div>
      </TitleBlock>

      {
        products.map(categories => {
          const { items, category } = categories;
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
