# Put NumPy through its paces

Build a small numerical toolkit and check that it behaves the same on one example as it does on a batch.

## Setup

Use a fresh Jupyter notebook with Python, NumPy, and a high-resolution timer. Create a 2 × 3 × 2 image containing the numbers 0 through 11 in row-major order. For classifier inputs, use a batch of scores with rows `[2, -1, 2]`, `[0, 0, 0]`, and `[-3, 1, 5]`.

## Tasks

### Build the toolkit

- [ ] Run a Markdown cell and a code cell, change an upstream variable, and demonstrate that restarting the kernel and running all cells reproduces the results.
- [ ] Implement a scalar sigmoid with Python and an element-wise sigmoid with NumPy. Compare their values on several inputs. Demonstrate the array version on scalar, vector, and matrix inputs, including logits with very large magnitudes.
- [ ] Implement the sigmoid derivative. Compare it against numerical slopes near zero and away from zero.
- [ ] Convert the image to a single column vector and back. Verify that the reconstructed image preserves the order of the channels and pixels.
- [ ] Normalize each row of a matrix to have unit Euclidean length. Check rows `[3, 4, 0]` and `[-2, 0, 0]`, then define and test what happens for an all-zero row.
- [ ] Convert a matrix of class scores into a row of softmax probabilities for each example. Check equal logits, a tie for first place, and a large offset added to every score within a row. Demonstrate and explain one unexpected result from asking NumPy to broadcast arrays of mismatched shapes.

### Measure and compare

- [ ] Compare Python loops against NumPy for a dot product, an outer product, element-wise multiplication, and a matrix–vector product. Validate values and shapes before comparing repeated timings on a larger input.
- [ ] Implement L1 and squared L2 losses as scalar sums over a vector of predictions. Compare both on exact predictions, positive and negative errors of equal size, and one increasingly large error. Plot how the two losses respond.

## Done when

- [ ] A fresh run produces a shape and numerical check for every operation, a loop versus vectorized timing table, and a short explanation of which errors have the largest impact on each loss.
