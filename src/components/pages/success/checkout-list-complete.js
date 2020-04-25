import React from "react"
import { connect } from "react-redux"
import styled from "styled-components"
import { rem } from "../../../utils/style-functions"
import { device } from "../../../utils/device-sizes"
import { CheckoutList, CheckoutListBody } from "../../../utils/containers"
import { CheckoutItems } from "../../shared"

const Container = styled.div`
  border: 1px solid #eeeeee;
  margin: ${rem(16)} 0;
  box-sizing: border-box;
  border-radius: 4px;
  background: white;
  display: block;
  padding: 0 ${rem(16)};

  @media ${device("min", "laptop")} {
    margin-top: 0;
  }
`

const CheckoutListComplete = ({ basket,display }) => {
  
  return (
    <Container>
      <CheckoutList style={{paddingBottom: `${rem(16)}`, paddingTop: 0}}>
        {basket.basket.map((item, index) => {
          return (
            <CheckoutListBody key={index}>
              <CheckoutItems display={"complete"} formatType="basket" item={item} key={index} />
            </CheckoutListBody>
          )
        })}
      </CheckoutList>
    </Container>
  )
}

const mapStateToProps = ({ basket }) => {
  return { basket }
}

export default connect(mapStateToProps)(CheckoutListComplete)
