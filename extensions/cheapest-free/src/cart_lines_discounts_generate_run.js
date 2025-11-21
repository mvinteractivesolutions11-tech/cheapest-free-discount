// Shopify Discount Function: Buy 3 → Cheapest Item Free (Only 1 free)

export default function run(input) {
  const cartLines = input.cart.lines || [];

  // No items → no discount
  if (cartLines.length === 0) {
    return { discounts: [] };
  }

  // Count total quantity
  let totalQty = 0;
  cartLines.forEach((line) => {
    totalQty += line.quantity;
  });

  // Need at least 3 items
  if (totalQty < 3) {
    return { discounts: [] };
  }

  // Convert price string to cents (integer)
  const priceToCents = (amount) => {
    const [whole, decimal = "00"] = amount.split(".");
    return parseInt(whole) * 100 + parseInt(decimal.padEnd(2, "0"));
  };

  // Find cheapest item
  let cheapestIndex = -1;
  let cheapestPrice = Number.MAX_SAFE_INTEGER;

  cartLines.forEach((line, index) => {
    if (line.cost?.amountPerQuantity?.amount) {
      const price = priceToCents(line.cost.amountPerQuantity.amount);
      if (price < cheapestPrice) {
        cheapestPrice = price;
        cheapestIndex = index;
      }
    }
  });

  // If not found → no discount
  if (cheapestIndex === -1) {
    return { discounts: [] };
  }

  // Discount applies to exactly 1 unit of cheapest item
  return {
    discounts: [
      {
        message: "Cheapest Item Free",
        targets: [
          {
            productVariant: {
              id: cartLines[cheapestIndex].merchandise.id,
            },
            quantity: 1,
          },
        ],
        value: {
          fixedAmount: {
            amount: (cheapestPrice / 100).toFixed(2),
          },
        },
      },
    ],
  };
}
