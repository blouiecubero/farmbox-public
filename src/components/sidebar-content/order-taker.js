import React from "react"
import { connect } from "react-redux"
import styled from "styled-components"
import { toggleOrderTracker } from "../../state/controls/controls-actions"
import { H3, H4 } from '../../utils/text-styles'
import { rem } from '../../utils/style-functions'
import SideBar from "../../utils/sidebar"
import SideBarPortal from "../../utils/portals/sidebar-portal"

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
`

const CloseBtnContainer = styled.div`
  display: flex;
  position: absolute;
  top: 24px;
  left: 24px;
  color: white;
  cursor: pointer;
`

const ImageContainer = styled.div`
  width: 100%;
  height: 25%;
`

const SelectContainer = styled.div`
  
`

const OrderTrackerSideBar = styled(SideBar)`
  transform: ${({ controls }) =>  controls.openOrderTracker ? "translateX(0)" : "translateX(-100%)"};
`

const OrderTrackerMenu = ({ toggleOrderTracker, controls, data }) => {
  return (
    <SideBarPortal>
      <OrderTrackerSideBar controls={controls}>
        <MenuStyle>
          <CloseBtnContainer onClick={() => toggleOrderTracker()}>
            <p>Back to shopping list</p>
          </CloseBtnContainer>
          <ImageContainer>
            <img src="https://via.placeholder.com/480x240" style={{ objectFit: 'cover', width: '100%', height: '100%'}} />
          </ImageContainer>
          <H3>
            Fuji Apple
          </H3>
          <p style={{ display: 'block', color: '#D93B3B', fontWeight: 'bold', marginBottom: `${rem(16)}` }}>
            PHP 350
          </p>
          <hr style={{width: `${rem(432)}`, height: `${rem(1)}`, margin: '0 auto', backgroundColor: '#EEEEEE'}} />
          <label for="per-piece">Toggle</label>
          <input type="radio" id="per-piece" />
          <div class="control-me"></div>
        </MenuStyle>
      </OrderTrackerSideBar>
    </SideBarPortal>
  )
}

const mapStateToProps = ({controls}) => {
    return {controls}
}

export default connect(mapStateToProps, { toggleOrderTracker })(OrderTrackerMenu)
