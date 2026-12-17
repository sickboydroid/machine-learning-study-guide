# Catch a bug in backpropagation

Build a checker that can tell you which parameter has a wrong gradient.

## Setup

Use NumPy and float64. Use input 3 and parameter 4 for a scalar multiplication test. For the network, use a `[2, 5, 3, 1]` classifier with ReLU hidden layers and a sigmoid output. The four input columns are `(1, 2)`, `(-1, 3)`, `(2, -2)`, `(0, -1)` with labels `[1, 0, 1, 0]`.

## Tasks

1. **Check one derivative.** Compare the scalar analytic derivative to a numerical derivative. Try several perturbation sizes and inspect how the disagreement changes.
2. **Check the network.** Flatten weights and biases into one reversible representation and match each gradient to its parameter. Compare every backward gradient against a numerical estimate on a batch where no ReLU switches branch during the check.
3. **Break it on purpose.** Flip one bias gradient's sign. Make the checker identify that parameter, then fix it and rerun the check.

## Done when

- Your scalar and network checks pass for correct gradients, fail for the injected bug, and leave the original parameters intact.
