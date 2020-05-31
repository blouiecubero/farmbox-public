import React, { useState, useEffect } from "react"
import { connect } from "react-redux"
import { rem } from "../../../utils/style-functions"
import { H3, Span } from "../../../utils/text-styles"
import {
  FormContainer,
  FormSelect,
  FormOption,
  FormLabel,
  FormTextField,
  FormFieldContainer,
  FormErrorIndicator,
} from "../../../utils/form"
import ValidateFields from "./form-validation-utils"
import { updateForm } from "../../../state/checkout/checkout-form-actions"


const CheckoutFirstPage = ({ checkoutForm, updateForm }) => {

  const [Address, setAddress] = useState({
    value: "",
    touched: false,
    valid: false,
    errorMessage: "",
    field: "Address"
  })

  const [ContactNumber, setContactNumber] = useState({
    value: "",
    touched: false,
    valid: false,
    errorMessage: "",
    field: "ContactNumber"
  })

  const [FullName, setFullName] = useState({
    value: "",
    touched: false,
    valid: false,
    errorMessage: "",
    field: "FullName"
  })

  const [City, setCity] = useState({
    value: "",
    touched: false,
    valid: false,
    errorMessage: "",
    field: "City"
  })

  useEffect(() => {

    if (!Address.value) {
      setAddress(checkoutForm.values.Address)
    }

    if (!ContactNumber.value) {
      setContactNumber(checkoutForm.values.ContactNumber)
    }
    if (!FullName.value) {
      setFullName(checkoutForm.values.FullName)
    }
    if (!City.value) {
      setCity(checkoutForm.values.City)
    }

  })

  return (
    <>
      <div>
        <H3>Tell us where to ship your order</H3>
        <Span>
          We need these details so we know where we can ship your item.
        </Span>
      </div>
      <FormContainer>
        <FormFieldContainer>
          <FormLabel
            htmlFor="FullName"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            Full Name
          </FormLabel>
          <FormTextField
            type="text"
            id="FullName"
            name="FullName"
            error={!FullName.valid && FullName.touched}
            value={FullName.value}
            placeholder="ex. Juan Dela Cruz"
            onChange={e => {
              setFullName(
                ValidateFields({
                  ...FullName,
                  value: e.target.value,
                },updateForm)
              )
            }}
          ></FormTextField>
          <FormErrorIndicator error={!FullName.valid && FullName.touched}>
            {FullName.errorMessage}
          </FormErrorIndicator>
        </FormFieldContainer>

        <FormFieldContainer>
          <FormLabel
            htmlFor="ContactNumber"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            Contact Number
          </FormLabel>
          <FormTextField
            type="number"
            id="ContactNumber"
            name="ContactNumber"
            placeholder="ex. +63 977 123 4567"
            error={!ContactNumber.valid && ContactNumber.touched}
            value={ContactNumber.value}
            onChange={e => {
              setContactNumber(
                ValidateFields({
                  ...ContactNumber,
                  value: e.target.value,
                },updateForm)
              )
            }}
          ></FormTextField>
          <FormErrorIndicator error={!ContactNumber.valid && ContactNumber.touched}>
            {ContactNumber.errorMessage}
          </FormErrorIndicator>
        </FormFieldContainer>

        <FormFieldContainer>
          <FormLabel
            htmlFor="Address"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            House No, Building / Street Name
          </FormLabel>
          <FormTextField
            type="text"
            id="Address"
            name="Address"
            value={Address.value}
            error={!Address.valid && Address.touched}
            placeholder="Where should we deliver your item?"
            onChange={e => {
              setAddress(
                ValidateFields({
                  ...Address,
                  value: e.target.value,
                },updateForm)
              )
            }}
          ></FormTextField>
          <FormErrorIndicator error={!Address.valid && Address.touched}>
            {Address.errorMessage}
          </FormErrorIndicator>
        </FormFieldContainer>

        <FormFieldContainer>
          <FormLabel
            htmlFor="City"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            City/Municipality
          </FormLabel>
          <FormSelect
            id="City"
            name="City"
            error={!City.valid && City.touched}
            value={City.value}
            onChange={e => {
              setCity(
                ValidateFields({
                  ...City,
                  value: e.target.value,
                },updateForm)
              )
            }}
          >
            <FormOption
              disabled={City.touched && City.value !== ""}
              hidden={City.touched && City.value !== ""}
            >
              Select a City / Municipality
            </FormOption>
            <FormOption>Manila</FormOption>
            <FormOption>Makati</FormOption>
            <FormOption>Pasig</FormOption>
          </FormSelect>
          <FormErrorIndicator error={!City.valid}>
            {City.errorMessage}
          </FormErrorIndicator>
        </FormFieldContainer>
      </FormContainer>
    </>
  )
}

const mapStateToProps = ({ checkoutForm }) => {
  return { checkoutForm }
}

export default connect(mapStateToProps,{updateForm})(CheckoutFirstPage)
