import React from "react"
import { connect } from "react-redux"
import { H3, Span } from "../../../utils/text-styles"
import { CheckoutList, CheckoutListBody } from "../../../utils/containers"
import { CheckoutItems } from "../../shared"

const CheckoutThirdPage = ({ basket }) => {
  return (
    <>
      <H3>Review your Order</H3>
      <Span>
        Make sure you review all of the details before you confirm your order.
      </Span>

      <CheckoutList>
        {basket.basket.map((item, index) => {
          return (
            <CheckoutListBody key={index}>
              <CheckoutItems formatType="basket" item={item.item} count={item.count} key={index} />
            </CheckoutListBody>
          )
        })}
      </CheckoutList>
    </>
  )
}

const mapStateToProps = ({ basket }) => {
  return { basket }
}

export default connect(mapStateToProps)(CheckoutThirdPage)
