import React from "react"
import styled from "styled-components"

import { device } from "../../utils/device-sizes"
import { rem } from "../../utils/style-functions"
import { H4, Span, PriceTag } from "../../utils/text-styles"
import { PlusMinusBtn } from "../../utils/buttons"
import { MenuClose } from "../../utils/icons"

const CheckoutContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex: 1;
  margin-top: ${rem(24)};
`

const ImageContainer = styled.div`
  flex: 1;
`

const CheckoutItemDetail = styled.div`
  display: flex;
  flex-direction: column;
  flex: 2;
  margin: 0 ${rem(12)};
`

const CheckoutItemCounter = styled.div`
  display: ${({show}) => show ? 'flex' : 'none' };
  justify-content: space-between;
  width: 100%;
  @media ${device("min", "laptop")} {
    width: 75%;
  }
`

const CustMenuClose = styled(MenuClose)`
  display: ${({show}) => show ? 'block' : 'none' };
`

const CheckoutItemNumberContainer = styled.div`
  background: #ffffff;
  border: 1px solid #dddddd;
  box-sizing: border-box;
  border-radius: 4px;
  width: 100%;
  display: flex;
  margin: 0 ${rem(8)};
  font-size: ${rem(14)};
`

const CheckoutItemNumber = styled.p`
  display: flex;
  margin: auto;
`

const CheckoutItemBasketFormat = ({ item, show }) => {
  return (
    <CheckoutItemDetail>
      <H4>{item.ProductName}</H4>
      <Span>
        {item.GroupingType.charAt(0).toUpperCase() + item.GroupingType.slice(1)}{" "}
        of {item.Size}pcs • {item.Weight}
        {item.Unit}
      </Span>
      <PriceTag style={{ marginTop: `${rem(4)}` }}>PHP {item.Price}</PriceTag>
      <CheckoutItemCounter show={show}>
        <PlusMinusBtn>-</PlusMinusBtn>
        <CheckoutItemNumberContainer>
          <CheckoutItemNumber>1</CheckoutItemNumber>
        </CheckoutItemNumberContainer>
        <PlusMinusBtn>+</PlusMinusBtn>
      </CheckoutItemCounter>
    </CheckoutItemDetail>
  )
}

const CheckoutItemDefaultFormat = ({ item, show }) => {
  return (
    <CheckoutItemDetail>
      <H4>{item.ProductName}</H4>
      <Span>
        {item.GroupingType.charAt(0).toUpperCase() + item.GroupingType.slice(1)}{" "}
        of {item.Size}pcs • {item.Weight}
        {item.Unit}
      </Span>
      <PriceTag style={{ marginTop: `${rem(4)}` }}>PHP {item.Price}</PriceTag>
      <CheckoutItemCounter show={show}>
        <PlusMinusBtn>-</PlusMinusBtn>
        <CheckoutItemNumberContainer>
          <CheckoutItemNumber>1</CheckoutItemNumber>
        </CheckoutItemNumberContainer>
        <PlusMinusBtn>+</PlusMinusBtn>
      </CheckoutItemCounter>
    </CheckoutItemDetail>
  )
}

const CheckoutItems = ({ item, formatType = "default", display="edit" }) => {
  const show = display !== "complete";
  const formatTypeComponent = {
    default: <CheckoutItemDefaultFormat show={show} item={item} />,
    basket: <CheckoutItemBasketFormat show={show} item={item} />,
  }

  return (
    <CheckoutContainer>
      <ImageContainer>
        <img
          alt={item.ProductName}
          src={item.ImageUrl}
          style={{
            objectFit: "cover",
            width: "100%",
            height: "100%",
            borderRadius: `${rem(8)}`,
          }}
        />
      </ImageContainer>
      {formatTypeComponent[formatType]}
      <CustMenuClose show={show} />
    </CheckoutContainer>
  )
}

export default CheckoutItems
