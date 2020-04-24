import React from "react"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../../../utils/device-sizes"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn } from "../../../utils/buttons"
import { CustH3, CustSpan } from "../../../utils/text-styles"
import {
  FormContainer,
  FormSelect,
  FormOption,
  FormLabel,
  FormTextField,
  FormFieldContainer,
} from "../../../utils/form"

const CheckoutFirstPage = () => {
  return (
    <>
      <div>
        <CustH3>Tell us where to ship your order</CustH3>
        <CustSpan>
          We need these details so we know where we can ship your item.
        </CustSpan>
      </div>
      <FormContainer>
        <FormFieldContainer>
          <FormLabel
            htmlFor="fullname"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            Full Name
          </FormLabel>
          <FormTextField
            type="text"
            id="fullname"
            name="fullname"
            placeholder="ex. Juan Dela Cruz"
          ></FormTextField>
        </FormFieldContainer>

        <FormFieldContainer>
          <FormLabel
            htmlFor="contactnumber"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            Contact Number
          </FormLabel>
          <FormTextField
            type="number"
            id="contactnumber"
            name="contactnumber"
            placeholder="ex. +63 977 123 4567"
          ></FormTextField>
        </FormFieldContainer>

        <FormFieldContainer>
          <FormLabel
            htmlFor="address"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            House No, Building / Street Name
          </FormLabel>
          <FormTextField
            type="text"
            id="address"
            name="address"
            placeholder="Where should we deliver your item?"
          ></FormTextField>
        </FormFieldContainer>

        <FormFieldContainer>
          <FormLabel
            htmlFor="city"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            City/Municipality
          </FormLabel>
          <FormSelect id="city" name="city">
            <FormOption value="" disabled defaultValue hidden>
              Select a City / Municipality
            </FormOption>
            <FormOption>Manila</FormOption>
            <FormOption>Makati</FormOption>
            <FormOption>Pasig</FormOption>
          </FormSelect>
        </FormFieldContainer>
      </FormContainer>
    </>
  )
}

export default CheckoutFirstPage
