export const computeTotal = basket => {
  return basket.basket.length > 1
    ? basket.basket.reduce((sum, current) => {
        let updatedSum
        if (typeof sum === "object") {
          updatedSum = sum.count * sum.item.SKU_Final_Price
        } else updatedSum = sum
        return updatedSum + current.count * current.item.SKU_Final_Price
      })
    : basket.basket[0].item.SKU_Final_Price * basket.basket[0].count
}
