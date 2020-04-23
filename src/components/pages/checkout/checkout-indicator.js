import React from "react"
import styled from "styled-components"
import { rem } from "../../../utils/style-functions"
import { themeColors } from "../../../utils/theme"

const CheckoutPageIndicator = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${rem(14)}
`

const CheckoutPageNumberOverlay = styled.div`
  display: flex;
  background: ${({ active }) =>
    active ? `${themeColors.mainLight}` : `${themeColors.disabled}`};
  height: 30px;
  flex-basis: 30px;
  border-radius: 100%;
  justify-content: center;
  align-items: center;
`

const CheckoutPageNumber = styled.p`
  border-radius: 100%;
  background: ${({ active }) =>
    active ? `${themeColors.main}` : `${themeColors.disabled}`};
  color: ${({ active }) => (active ? `white` : `${themeColors.disabledText}`)};
  font-size: ${rem(12)};
  font-weight: 800;
  height: 24px;
  flex-basis: 24px;
  padding: ${rem(3)} ${rem(8)};
  margin: auto;
`

const CheckoutLineInBetween = styled.div`
  border: ${({ active }) =>
    active
      ? `1px solid ${themeColors.main}`
      : `1px solid ${themeColors.disabled}`};
  display: ${({ willRender }) => (willRender ? `flex` : `none`)};
  flex-basis: 25%;
  margin: auto 8px;
`

const CheckoutIndicator = ({ checkoutNavState }) => {
  return (
    <CheckoutPageIndicator>
      {Object.keys(checkoutNavState).map((item, index) => {
        /**
         *   This portion of code will check to see if it will:
         * - Render a line in between numbers (Number should not be the last element)
         * - If the line in between numbers is active (Will color the line red if the next item is active)
         */

        const intItem = parseInt(item)
        const renderLine = intItem < Object.values(checkoutNavState).length
        let lineActive = false

        if (renderLine) {
            console.log('checkoutNavState[nextItem]',checkoutNavState[nextItem])
          let nextItem = intItem + 1
          lineActive = checkoutNavState[nextItem].active
        }

        return (
          <React.Fragment key={index}>
            <CheckoutPageNumberOverlay active={checkoutNavState[item].active}>
              <CheckoutPageNumber active={checkoutNavState[item].active}>
                {checkoutNavState[item].key}
              </CheckoutPageNumber>
            </CheckoutPageNumberOverlay>

            <CheckoutLineInBetween
              active={lineActive}
              willRender={renderLine}
            />
          </React.Fragment>
        )
      })}
      {}
    </CheckoutPageIndicator>
  )
}

export default CheckoutIndicator 