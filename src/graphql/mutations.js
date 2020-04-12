/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const createProducts = `mutation CreateProducts(
  $input: CreateProductsInput!
  $condition: ModelProductsConditionInput
) {
  createProducts(input: $input, condition: $condition) {
    brand
    category
    weight
    price
    productName
    size
    uniqueItemName
    unit
  }
}
`;
export const updateProducts = `mutation UpdateProducts(
  $input: UpdateProductsInput!
  $condition: ModelProductsConditionInput
) {
  updateProducts(input: $input, condition: $condition) {
    brand
    category
    weight
    price
    productName
    size
    uniqueItemName
    unit
  }
}
`;
export const deleteProducts = `mutation DeleteProducts(
  $input: DeleteProductsInput!
  $condition: ModelProductsConditionInput
) {
  deleteProducts(input: $input, condition: $condition) {
    brand
    category
    weight
    price
    productName
    size
    uniqueItemName
    unit
  }
}
`;
