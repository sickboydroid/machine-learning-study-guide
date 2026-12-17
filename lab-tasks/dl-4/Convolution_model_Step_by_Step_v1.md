# Build and verify a convolution engine

Implement the convolution and pooling primitives of a CNN in NumPy, then make your gradient tests catch an indexing mistake.

## Setup

Use NumPy and float64. Use batch–height–width–channel order for inputs and height–width–input channel–output channel order for filters. Start with a single 4 × 5 image containing 0 through 19 in row-major order and one channel. Then generate a seeded batch of two 5 × 6 images with three channels and two 3 × 3 filters. Use stride and padding settings that differ between tests.

## Tasks

### Build the forward operations

- [ ] Implement zero padding on both spatial axes. Check that the batch and channels are preserved and that zero padding of size zero leaves all values unchanged.
- [ ] Compute one scalar convolution response for a window, matching filter, and bias. Verify the result by hand with an asymmetric filter and nonzero bias.
- [ ] Implement convolution over a batch with configurable stride and padding. Return the output feature maps and the information needed by a backward pass. Test multiple filters and channels, both padding settings, and stride 2 on a shape with an incomplete final window.
- [ ] Implement max and average pooling with configurable spatial window and stride. Test windows that overlap, windows that leave an unused edge, and a negative-valued patch.

### Trace the backward operations

- [ ] Implement convolution backward. Return gradients for the original unpadded input, filters, and biases. Check the gradients independently by defining a scalar objective that weights your output values by a fixed upstream array.
- [ ] Create a max-pooling mask for a window with a unique maximum. Declare and test your tie policy on equal maxima. Create a uniform gradient-distribution function for average pooling and verify its contributions sum to the upstream value.
- [ ] Implement backward passes for both pooling modes. Test a case where adjacent windows send gradient to the same input coordinate, then use numerical checks away from max-pooling ties.
- [ ] Apply two filters of your own design to an image containing horizontal and vertical stripes. Compare the feature maps before and after pooling and describe which spatial information disappears.

## Done when

- [ ] You have hand-verified forward cases, numerical checks for convolution and both pooling gradients, and a feature-map comparison for a recognizable image.
