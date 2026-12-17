# See how close a numerical derivative gets

Estimate derivatives from small input changes and find where the estimates lose accuracy.

## Setup

Use NumPy, SymPy, and Matplotlib. Test these functions and input values.

| Function | Inputs |
| --- | --- |
| $w^2$ | −3, 0, 2, 3 |
| $2w$ | −3, 0, 3 |
| $w^3$ | −2, 0, 2 |
| $1/w$ | −2, 0.1, 2 |
| $1/w^2$ | −4, 0.1, 4 |

## Tasks

1. **Estimate each slope.** Write a derivative estimator that uses two function evaluations. Run it on every pair in the table with a step of 0.001.
2. **Check the estimates.** Get symbolic derivatives with SymPy and compare them with your estimates at the same inputs.
3. **Change the step size.** For $w^2$ at 3 and $1/w$ at 0.1, try steps from $10^{-1}$ to $10^{-16}$. Plot absolute error and describe the range where your estimator is most accurate.

## Done when

- You can show a numerical and symbolic result for every test and use the graph to justify a range of step sizes.
