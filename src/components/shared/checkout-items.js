import React, {useState, useEffect} from "react"
import { connect } from "react-redux"
import styled from "styled-components"

import { device } from "../../utils/device-sizes"
import { rem } from "../../utils/style-functions"
import { H4, Span, PriceTag } from "../../utils/text-styles"
import { PlusMinusBtn } from "../../utils/buttons"
import { MenuClose } from "../../utils/icons"
import { deleteItemToBasket, updateItemToBasket } from "../../state/basket/basket-actions"
import { universalVariables } from '../../utils/universal-variables'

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
  width: 50%;
  display: flex;
  margin: 0 ${rem(8)};
  font-size: ${rem(14)};
`

const CheckoutItemNumber = styled.p`
  display: flex;
  margin: auto;
`

const CheckoutItemBasketFormat = ({ updateItemToBasket, count, item, show }) => {
  const { SKU_Name, Product_Name, SKU_Final_Price } = item

  const [orderCount, setOrderCount] = useState(count);

  const updateOrder = (option) => {
    let result
    if (option === 'add') {result = orderCount + 1}
    if (option === 'subtract') {result = orderCount - 1}
    if (result < 1) { result = 1 }  
    
    setOrderCount(result)
    updateItemToBasket({ count: result, item})
  }

  useEffect(() => {
    setOrderCount(count)
  })

  return (
    <CheckoutItemDetail>
      <H4>{Product_Name}</H4>
      <Span>
        {SKU_Name}
      </Span>
      <PriceTag style={{ marginTop: `${rem(4)}` }}>{universalVariables.currency} {SKU_Final_Price * orderCount}</PriceTag>
      <CheckoutItemCounter show={show}>
        <PlusMinusBtn onClick={() => updateOrder('subtract')}>-</PlusMinusBtn>
        <CheckoutItemNumberContainer>
          <CheckoutItemNumber>{orderCount}</CheckoutItemNumber>
        </CheckoutItemNumberContainer>
        <PlusMinusBtn onClick={() => updateOrder('add')}>+</PlusMinusBtn>
      </CheckoutItemCounter>
    </CheckoutItemDetail>
  )
}


const CheckoutItems = ({ updateItemToBasket, deleteItemToBasket, item= {}, count =0, formatType = "default", display="edit" }) => {
  const show = display !== "complete";

  return (
    <CheckoutContainer>
      <ImageContainer>
        <img
          alt={item.Product_Name}
          src={item.SKU_Image_Link}
          style={{
            objectFit: "cover",
            width: "100%",
            height: "100%",
            borderRadius: `${rem(8)}`,
          }}
        />
      </ImageContainer>
      <CheckoutItemBasketFormat updateItemToBasket={updateItemToBasket} show={show} count={count} item={item} />,
      <CustMenuClose onClick={()=> deleteItemToBasket(item)} show={show} />
    </CheckoutContainer>
  )
}

export default connect(null, {deleteItemToBasket, updateItemToBasket})(CheckoutItems)
