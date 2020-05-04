export const initialFormState = {
  values: {
    Address: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "Address",
    },
    City: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "City",
    },
    ContactPerson: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "ContactPerson",
    },
    ContactNumber: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "ContactNumber",
    },
    Email: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "Email",
    },
    PaymentMethod: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "PaymentMethod",
    },
    TotalAmount: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "TotalAmount",
    },
    FullName: {
      value: "",
      touched: false,
      valid: false,
      errorMessage: "",
      field: "FullName",
    },
  },
  valid: false,
}

export const initialPageState = {
  currentPage: 1,
  pageState: {
    "1": {
      active: true,
      name: "Delivery",
      key: 1,
      backBtnText: "shopping list",
    },
    "2": {
      active: false,
      name: "Payment",
      key: 2,
      backBtnText: "shipping details",
    },
    "3": {
      active: false,
      name: "Review",
      key: 3,
      backBtnText: "payment information",
    },
  },
}



export const bodyMocked = {
    ContactPerson: "Yamcha",
    DeliveryDate: "2020-05-02",
    Address: "221B Baker St",
    ContactNumber: "0912823828",
    TotalAmount: 400,
    Items: [
      {
        Brand: "Nestle",
        Category: "Apples",
        Weight: "80",
        Price: "400",
        ProductName: "Nestle Apples",
        GroupingType: "box",
        Unit: "kg",
        ImageUrl:
          "https://farmbox-assets.s3-ap-southeast-1.amazonaws.com/menu-box-of-grapes-2.png",
      },
      {
        Brand: "Nestle",
        Category: "Apples",
        Weight: "80",
        Price: "400",
        ProductName: "Nestle Apples",
        GroupingType: "box",
        Unit: "kg",
        ImageUrl:
          "https://farmbox-assets.s3-ap-southeast-1.amazonaws.com/menu-box-of-grapes-2.png",
      },
      {
        Brand: "Nestle",
        Category: "Apples",
        Weight: "80",
        Price: "400",
        ProductName: "Nestle Apples",
        GroupingType: "box",
        Unit: "kg",
        ImageUrl:
          "https://farmbox-assets.s3-ap-southeast-1.amazonaws.com/menu-box-of-grapes-2.png",
      },
      {
        Brand: "Nestle",
        Category: "Apples",
        Weight: "80",
        Price: "400",
        ProductName: "Nestle Apples",
        GroupingType: "box",
        Unit: "kg",
        ImageUrl:
          "https://farmbox-assets.s3-ap-southeast-1.amazonaws.com/menu-box-of-grapes-2.png",
      },
    ],
  }
