# Measure what a skip connection buys you

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Build a ResNet and compare how deep networks train with and without skip connections.

## Setup

Use TensorFlow 2/Keras, h5py, and Matplotlib. In Deep Learning Specialization → Course 4 → Week 2 → `labs/W2A1`, load `datasets/train_signs.h5` and `datasets/test_signs.h5` using their `*_set_x` and `*_set_y` arrays, with `list_classes` in the test file. The six-class inputs are 64 × 64 RGB images scaled to [0, 1]. Load the bundled `resnet50.h5` with `compile=False` for inference. Use the same scaling for both networks.

![A residual block combines a transformed branch with an identity or a projected shortcut of matching shape](../figures/dl-resnet-shortcuts.png)

## Tasks

1. **Make two residual blocks.** Build a three-convolution bottleneck with 1 × 1, 3 × 3, and 1 × 1 kernels, batch normalization, and ReLU. Build both shortcut variants shown above. Test the inputs to the addition for stride 1 and stride 2.
2. **Build a ResNet-50.** Assemble four stages of 3, 4, 6, and 3 blocks with output widths 256, 512, 1024, and 2048. Downsample at the start of each stage after the first. Use a convolution and pooling stem and an average-pooling classifier for six signs. Verify the feature map shapes on one batch. Train for a short, recorded budget and compare held-out predictions with the bundled model. A small stratified training subset is enough for this run.
3. **Test the shortcut.** Train two smaller networks of equal depth with the same settings, toggling the shortcuts between runs. Compare loss curves and gradient magnitudes in the early layers.

## Done when

- Both block variants pass shape checks and your experiment shows how shortcuts affected training.
