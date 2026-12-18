# NumPy for neural networks

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Build a few NumPy functions you can reuse in a neural network, then check what they do on small inputs.

## Setup

Use Python and NumPy in a fresh notebook.

- **Image**. Fill a height × width × channel array of shape `(2, 3, 2)` with 0 through 11 in row-major order.
- **Class scores**. Use three rows, `[2, -1, 2]`, `[0, 0, 0]`, and `[-3, 1, 5]`. Each row belongs to one example.

![Two image channels can be represented as a single 12-entry column and reconstructed as an image](../figures/dl-array-shapes.png)

## Tasks

1. **Build the array functions.** Implement scalar and array sigmoid, the sigmoid derivative, image-to-column conversion, row normalization, and row-wise softmax. Check that the image makes a full round trip. For row normalization, state how you handle an all-zero row. For softmax, check that each row is a probability distribution even with large scores.
2. **Compare loops and arrays.** Write each operation once with Python loops and once with NumPy. Use vectors `[1, -2, 3]` and `[4, 0, -1]` and matrix rows `[1, 2, 0]` and `[3, 0, -1]`. Compare dot, outer, element-wise, and matrix–vector products before timing larger inputs.
3. **Compare two losses.** Implement L1 and squared L2 as sums over prediction errors. Plot each loss as you make one prediction increasingly wrong.

## Done when

- The notebook runs from a fresh kernel, and you can explain the loss plot and an array shape mistake your checks would catch.
