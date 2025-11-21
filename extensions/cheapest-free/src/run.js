// run.js

export async function run(input, graphql) {
  const cart = input.cart;

  // Buy 2 get cheapest free
  if (cart.lines.length >= 3) {
    const sorted = [...cart.lines].sort(
      (a, b) => a.cost.amount - b.cost.amount
    );

    const cheapest = sorted[0];

    return {
      discounts: [
        {
          message: "Cheapest item free",
          targets: [
            {
              cartLine: {
                id: cheapest.id,
              },
            },
          ],
          value: {
            percentage: {
              value: 100,
            },
          },
        },
      ],
    };
  }

  return { discounts: [] };
}
