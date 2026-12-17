# Build a convolution layer in NumPy

Build forward and backward operations for convolution and pooling, then check that the gradients reach the right input cells.

## Setup

Use NumPy and float64. Start with a 4 × 5 single-channel image containing 0 through 19 in row-major order. For batch tests, use two seeded 5 × 6 images with three channels and two 3 × 3 filters. Use batch–height–width–channel order for input and height–width–input channel–output channel order for filters.

![The 4 by 5 input grid with a 2 by 2 example window outlined](../figures/dl-convolution-window.png)

## Tasks

1. **Build convolution.** Implement zero padding, convolution on one window, and convolution over a batch with adjustable stride and padding. Check one asymmetric filter by hand and check the batch output shape.
2. **Build pooling.** Implement max and average pooling with adjustable window size and stride. Check both on a small patch whose pooling windows overlap.
3. **Check the backward passes.** Compute convolution gradients for inputs, filters, and biases, and input gradients for both kinds of pooling. Compare each with numerical estimates, including a case where two pooling windows contribute to the same input.

## Done when

- Your forward checks pass and your numerical tests agree with the gradients for convolution, max pooling, and average pooling.
