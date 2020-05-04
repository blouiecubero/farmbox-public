import React from "react"
import { connect } from "react-redux"
import styled from "styled-components"
import { rem } from "../../../utils/style-functions"
import { themeColors } from "../../../utils/theme"

const CheckoutPageIndicator = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${rem(14)};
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

const CheckoutIndicator = ({ checkoutControls }) => {

  const { pageState } = checkoutControls
 
  return (
    <CheckoutPageIndicator>
      {Object.keys(pageState).map((eachPage, index) => {
        /**
         *   This portion of code will check to see if it will:
         * - Render a line in between numbers (Number should not be the last element)
         * - If the line in between numbers is active (Will color the line red if the next eachPage is active)
         */

        const intEachPage = parseInt(eachPage)
        const renderLine = intEachPage < Object.values(pageState).length
        let lineActive = false

        if (renderLine) {
          let nextPage = intEachPage + 1
          lineActive = pageState[nextPage].active
        }

        return (
          <React.Fragment key={index}>
            <CheckoutPageNumberOverlay active={pageState[eachPage].active}>
              <CheckoutPageNumber active={pageState[eachPage].active}>
                {pageState[eachPage].key}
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

const mapStateToProps = ({ checkoutControls }) => {
  return { checkoutControls }
}

export default connect(mapStateToProps)(CheckoutIndicator)
