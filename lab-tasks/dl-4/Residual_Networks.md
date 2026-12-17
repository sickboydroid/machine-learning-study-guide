# Measure what a skip connection buys you

Build two residual block types, assemble a ResNet-50 for hand-sign recognition, and measure whether shortcuts change the behavior of a deep network.

## Setup

Use TensorFlow 2/Keras, h5py, NumPy, and Matplotlib. Under Deep Learning Specialization → Course 4 → Week 2 → `labs/W2A1`, load `datasets/train_signs.h5` with `train_set_x` and `train_set_y`, and `datasets/test_signs.h5` with `test_set_x`, `test_set_y`, and `list_classes`. Images are 64 × 64 RGB, with six classes. The folder also includes `resnet50.h5` and `images/my_image.jpg`. Load the pretrained HDF5 model for inference with compilation disabled.

## Tasks

### Audit both bottleneck blocks

- [ ] Implement an identity-shortcut bottleneck with three convolutions of sizes 1 × 1, 3 × 3, and 1 × 1. Use batch normalization, ReLU, and element-wise residual addition. The block must preserve the input height, width, and channel count.
- [ ] Implement the learned-projection version, where the shortcut can match a different output channel count and spatial stride. Test stride 1 and stride 2 and compare shapes before the addition. Check both kinds of block in training and inference mode.
- [ ] Run a test with the residual branch neutralized. Establish what the block returns on a chosen input, including its final activation, and show how this behavior distinguishes the two shortcut types.

### Assemble and benchmark

- [ ] Build a ResNet-50 using a 7 × 7 stride-2 convolution with 64 filters, batch normalization, ReLU, and max pooling as the stem. Use four stages with 3, 4, 6, and 3 bottleneck blocks and stage output widths 256, 512, 1024, and 2048. Keep resolution in the first stage and downsample by 2 when entering each later stage. Finish with average pooling and six class scores or probabilities consistent with your loss.
- [ ] Print a stage-by-stage shape and parameter audit. Train your model for a documented budget. For a shorter controlled comparison, build shallower variants of equal depth with and without shortcuts and record train loss and the gradient norms near the front and back of each network under the same training budget.
- [ ] Evaluate your trained model and the provided `resnet50.h5` model on the same held-out sign images. Report accuracy and one input on which the models disagree. Try `images/my_image.jpg` or an original sign image and report the predicted class and confidence.

## Done when

- [ ] Both block variants have independent checks, the full network has a verifiable stage audit, and your comparison shows what the measurements actually say about training with shortcuts.
