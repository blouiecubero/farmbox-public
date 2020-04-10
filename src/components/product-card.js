import React, { useContext } from 'react';
import styled from 'styled-components';
import Image from './image';

import { device } from '../utils/device-sizes';
import { rem } from '../utils/style-functions';
import { CustH4 } from '../utils/text-styles';
import { PlusMinusBtn } from '../utils/buttons';


const ProductCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-right: ${rem(24)};
`;

const ImageContainer = styled.div`
  width: ${({ items }) => (items.length > 1 ? `${rem(288)}` : `${rem(328)}`)};
  height: ${rem(165)};
  margin-top: ${rem(16)};
  border: none;
  border-radius: 4px;
`;

const MiscDetailsContainer = styled.div`
  display: flex;
  justify-content: space-between;
`;


const ProductCard = ({ items, item }) => {
  const { name, image, grouping_type, price, quantity, weight, weight_unit } = item
  return (
    <ProductCardContainer>
      {/* <Image width={`${rem(288)}`} height={`${rem(165)}`} borderRadius={'4px'} imageName={'gatsby-icon.png'} /> */}
      <ImageContainer items={items} >
        <img src={image} style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: `${rem(8)}` }} />
      </ImageContainer>
      <CustH4 style={{ marginTop: `${rem(8)}` }}>{name}</CustH4>
      <MiscDetailsContainer>
        <div>
          <span>
            {grouping_type.charAt(0).toUpperCase() + grouping_type.slice(1)} of {quantity}pcs • {weight}{weight_unit}
          </span>
          <span style={{ display: 'block', color: '#D93B3B', fontWeight: 'bold', marginTop: `${rem(4)}` }}>
            PHP {price}
          </span>
        </div>
        <PlusMinusBtn>+</PlusMinusBtn>
      </MiscDetailsContainer>
    </ProductCardContainer>
  );
}

export default ProductCard;