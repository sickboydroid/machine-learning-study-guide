# Catch a bug in your backpropagation

Build a numerical checker and ask it to pinpoint a deliberately broken gradient in a small network.

## Setup

Use NumPy and float64. Start with a scalar forward operation that multiplies input 3 by parameter 4. For the network check, use two features and four examples with columns `(1, 2)`, `(-1, 3)`, `(2, -2)`, `(0, -1)` and labels `[1, 0, 1, 0]`. Use a network of widths `[2, 5, 3, 1]` with ReLU hidden layers and a sigmoid output. Choose reproducible initial parameters.

## Tasks

### Calibrate a scalar checker

- [ ] Implement the scalar operation and its analytic derivative with respect to the parameter. Independently estimate the derivative from nearby parameter values.
- [ ] Return a documented relative disagreement score. Try several perturbation sizes and plot the score. Include a zero-gradient case and define how your checker treats two zero gradients.

### Audit the whole network

- [ ] Implement a reversible representation that packs weights and biases into a flat vector. Pack gradients in the matching order. Confirm a round trip preserves every original value and shape.
- [ ] Compute an independent estimate for every parameter derivative of the network's mean binary cross-entropy. Report both a global disagreement score and the location of the largest per-parameter discrepancies, using layer and parameter names.
- [ ] Run the check on an interior point where no ReLU changes branch during a perturbation. Then create a case that crosses a ReLU boundary and describe how it affects your interpretation.
- [ ] Inject a bug such as a flipped sign in one layer's bias gradient. Demonstrate that your checker detects and localizes it. After correcting the bug, verify the check passes and that the original parameters never changed during the check.

## Done when

- [ ] Your report shows a scalar calibration, a passing network check, a clear failure for the injected bug, and how you distinguished a nondifferentiable case from a backward-pass error.
