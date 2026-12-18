# Build a convolution layer in NumPy

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Build forward and backward operations for convolution and pooling, then check that the gradients reach the right input cells.

## Setup

Use NumPy and float64. Start with a 4 × 5 single-channel image containing 0 through 19 in row-major order. For batch tests, use standard normal inputs and filters from NumPy's default generator with seed 42. Work with input shape `(2, 5, 6, 3)` in batch–height–width–channel order, filter shape `(3, 3, 3, 2)` in height–width–input channels–output channels order, and two filter biases.

![The 4 by 5 input grid with a 2 by 2 example window outlined](../figures/dl-convolution-window.png)

## Tasks

1. **Build convolution.** Start with the outlined window and one asymmetric filter, then check one response by hand. Extend the operation to a batch with adjustable stride and zero padding. Verify the shapes for stride 1 without padding and stride 2 with one pixel of padding.
2. **Build pooling.** Implement max and average pooling with adjustable window size and stride. Check both on a small patch whose pooling windows overlap.
3. **Check the backward passes.** Compute convolution gradients for inputs, filters, and biases, and input gradients for both kinds of pooling. Compare each with numerical estimates using a fixed upstream gradient. Include a case where two pooling windows contribute to one input, and use distinct values within a window for the max-pooling check.

## Done when

- Your forward checks pass and your numerical tests agree with the gradients for convolution, max pooling, and average pooling.
