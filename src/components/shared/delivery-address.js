import React, { useState, useEffect } from "react"
import { connect } from "react-redux"
import styled from "styled-components"
import { rem } from "../../utils/style-functions"
import { StyledText } from "../../utils/text-styles"
import { themeColors } from "../../utils/theme"
import { GrMap } from "react-icons/gr"

const DeliveryAddressBody = styled.div`
  padding: ${rem(16)};
  display: flex;
  flex-direction: column;
  border: 1px solid #eeeeee;
  box-sizing: border-box;
  border-radius: 4px;
  padding: auto;
  align-items: center;
  position: relative;
  background: white;
`
const DeliveryAddressText = styled(StyledText)`
  font-size: ${rem(14)};
  font-weight: normal;
  text-align: center;
  line-height: ${rem(24)};
  padding-left: 0;
  b {
    padding-left: ${rem(2)};
  }
`

const EditDetails = styled(StyledText)`
  color: ${themeColors.linkColor};
  cursor: pointer;
  position: absolute;
  top: 0;
  right: ${rem(16)};
  display: ${({ show }) => (show ? "block" : "none")};
`

const MapIcon = styled(GrMap)`
  font-size: ${rem(48)};
`

const placeholder = {
  name: "Brian Cubero",
  contactNumber: "+639771234567",
  address: "Blk 50. Lot 6, Batangas st. South City Homes, Binan City, Laguna",
}

const DeliveryAddress = ({
  checkoutForm,
  showEdit = true,
  onClick = () => {},
}) => {
  console.log("checkoutForm.values", checkoutForm.values)

  const [address, setAddress] = useState("")
  const [fullName, setFullName] = useState("")
  const [contactNumber, setContactNumber] = useState("")

  useEffect(() => {
    setAddress(checkoutForm.values.Address.value)
    setFullName(checkoutForm.values.FullName.value)
    setContactNumber(checkoutForm.values.ContactNumber.value)
  })

  return (
    <DeliveryAddressBody>
      <EditDetails show={showEdit} onClick={() => onClick()}>
        Edit Details
      </EditDetails>
      <MapIcon />
      <DeliveryAddressText>
        Delivering to <b>{`${address}`}</b>
      </DeliveryAddressText>
      <DeliveryAddressText>
        {`${fullName}`} | {`${contactNumber}`}
      </DeliveryAddressText>
    </DeliveryAddressBody>
  )
}

const mapStateToProps = ({ checkoutForm }) => {
  return { checkoutForm }
}

export default connect(mapStateToProps)(DeliveryAddress)
