# Build a NumPy network that can change depth

Write a binary classifier that can use different layer widths without rewriting the forward or backward pass.

## Setup

Use NumPy and float64. Generate a batch of five examples with three features using NumPy's default generator with seed 42. Store examples in columns and use labels `[1, 0, 1, 0, 1]`. Test widths `[3, 4, 1]` and `[3, 5, 4, 2, 1]`.

## Tasks

1. **Build the forward pass.** Initialize parameters from a list of layer widths. Implement affine, ReLU, and sigmoid layer operations and compose them into a classifier with ReLU hidden layers and one sigmoid output. Check each layer's output and cache shape, then calculate mean binary cross-entropy.
2. **Build the backward pass.** Write layer and whole-network backward operations that return gradients for inputs, weights, and biases. Compare parameter gradients with numerical estimates at both depths.
3. **Run a short training test.** Implement the parameter update and use one training loop for both architectures. Check that loss decreases on the test batch.

## Done when

- The same importable network code passes gradient checks and takes training steps at both depths.
