# Catch a bug in backpropagation

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Build a checker that can tell you which parameter has a wrong gradient.

## Setup

Use NumPy and float64. For the scalar test, the model multiplies input 3 by parameter 4.

For the network, reuse your NumPy forward and backward code with widths `[2, 5, 3, 1]`, ReLU in the hidden layers, and a sigmoid output. Use input columns `(1, 2)`, `(-1, 3)`, `(2, -2)`, and `(0, -1)` with labels `[1, 0, 1, 0]`.

![Weight and bias entries have corresponding places in the flat parameter and gradient vectors](../figures/dl-gradient-parameter-map.png)

## Tasks

1. **Check one derivative.** Compare the scalar analytic derivative to a numerical derivative. Try several perturbation sizes and inspect how the disagreement changes.
2. **Check the network.** Use a reversible flat representation with the correspondence shown above. Compare every backward gradient against a numerical estimate of the same mean binary cross-entropy. Use parameters where each ReLU stays on the same branch during the check.
3. **Break it on purpose.** Flip one bias gradient's sign. Make the checker report the layer and parameter entry with the largest disagreement. Fix the injected bug and rerun with the same inputs.

## Done when

- Your scalar and network checks pass for correct gradients, fail for the injected bug, and leave the original parameters intact.
