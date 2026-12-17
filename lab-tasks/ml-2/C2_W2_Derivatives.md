# Measure a derivative before trusting it

Compare numerical and symbolic derivatives and find where a finite calculation stops helping.

## Setup

Use Python, NumPy, and SymPy. Use floating-point steps from $10^{-1}$ down to $10^{-16}$ in powers of ten. The test functions are $w^2$, $2w$, $w^3$, $1/w$, and $1/w^2$.

## Tasks

### Build and verify an estimator

- [ ] Write a function that estimates the derivative at a supplied point from two function evaluations separated by a supplied positive step. Return the estimated slope.
- [ ] Find symbolic derivatives for the five functions and evaluate them at the points below. Obtain a numerical estimate for each same pair using a step of 0.001.

  | Function | Evaluation points |
  | --- | --- |
  | $w^2$ | −3, 0, 2, 3 |
  | $2w$ | −3, 0, 3 |
  | $w^3$ | −2, 0, 2 |
  | $1/w$ | −2, 0.1, 2 |
  | $1/w^2$ | −4, 0.1, 4 |

- [ ] Produce a table of numerical slopes, symbolic slopes, absolute errors, and any undefined evaluations. Demonstrate how your procedure handles input zero for either reciprocal function.

### Investigate the step size

- [ ] Repeat on $w^2$ at 3 and $1/w$ at 0.1 for all prescribed step sizes. Plot absolute error versus step on logarithmic axes and account for any zero or non-finite values you observe.
- [ ] Explain whether reducing the step always improves the estimate. Use evidence from the experiment and connect derivative signs to the behavior of at least two test functions.

## Done when

- [ ] You have an executable estimator, a symbolic reference independent of that estimator, and an error plot that shows where the numerical estimate becomes unreliable.
