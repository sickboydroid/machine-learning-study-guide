# NumPy for neural networks

Build a few NumPy functions you can reuse in a neural network, then check what they do on small inputs.

## Setup

Use Python, NumPy, and a fresh notebook. Make a 2 × 3 × 2 image with values 0 through 11 in row-major order, and a score matrix with rows `[2, -1, 2]`, `[0, 0, 0]`, and `[-3, 1, 5]`.

## Tasks

1. **Build the array functions.** Implement scalar and array sigmoid, the sigmoid derivative, image-to-column conversion, row normalization, and row-wise softmax. Try them on the inputs above and check the values and shapes. Include a row of zeros and very large scores in your checks.
2. **Compare loops and arrays.** Compute a dot product, outer product, element-wise product, and matrix–vector product each way. Check that the results match before timing them on larger inputs.
3. **Compare two losses.** Implement L1 and squared L2 as sums over prediction errors. Plot each loss as you make one prediction increasingly wrong.

## Done when

- The notebook runs from a fresh kernel, and you can explain the loss plot and an array shape mistake your checks would catch.
