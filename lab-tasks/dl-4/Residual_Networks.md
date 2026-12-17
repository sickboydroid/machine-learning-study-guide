# Measure what a skip connection buys you

Build a ResNet and compare how deep networks train with and without skip connections.

## Setup

Use TensorFlow 2/Keras, h5py, and Matplotlib. In Deep Learning Specialization → Course 4 → Week 2 → `labs/W2A1`, load `datasets/train_signs.h5` and `datasets/test_signs.h5` using their `*_set_x` and `*_set_y` arrays, with `list_classes` in the test file. The six class inputs are 64 × 64 RGB images. Load the bundled `resnet50.h5` with compilation disabled when using it as an inference baseline.

## Tasks

1. **Make two residual blocks.** Build a three-convolution bottleneck with 1 × 1, 3 × 3, and 1 × 1 kernels, batch normalization, and ReLU. Support an identity shortcut and a projection shortcut for changes in shape. Test the shapes at the addition for stride 1 and 2.
2. **Build a ResNet-50.** Assemble four stages of 3, 4, 6, and 3 blocks with output widths 256, 512, 1024, and 2048. Downsample at the start of each stage after the first. Add a convolution and pooling stem, and an average pooling classifier for six signs. Trace the feature map shapes and compare held-out predictions from your trained model and the bundled model.
3. **Test the shortcut.** Train two smaller networks of equal depth and with the same settings, one with shortcuts and one without. Compare loss curves and gradient magnitudes in the early layers.

## Done when

- Both block variants pass shape checks and your experiment shows how shortcuts affected training.
