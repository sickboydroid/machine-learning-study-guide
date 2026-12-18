# Label the road one pixel at a time

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a U-Net and compare its predicted road-scene masks with the true masks.

## Setup

Use TensorFlow 2/Keras, Pillow, and Matplotlib. Under Deep Learning Specialization → Course 4 → Week 3 → `labs/W3A2`, pair PNGs in `data/CameraRGB` and `data/CameraMask` by filename. The red channel stores the integer class IDs, which range from 0 to 22. Work at 96 × 128. Sort pairs by basename and hold out the final 20% of frames for validation.

![A 96 by 128 RGB image pairs with a class-ID mask and the model returns 23 scores per pixel](../figures/dl-unet-shapes.png)

## Tasks

1. **Check the paired images.** Prepare normalized RGB inputs and integer masks. Show an image beside its aligned mask. Compare the set of integer class IDs before and after resizing, and confirm all IDs remain between 0 and 22.
2. **Build the U-Net.** Implement a reusable encoder block with convolution, optional dropout and pooling, and a decoder block with learned upsampling and its matching skip input. Assemble four stages in each direction and return 23 logits per pixel. Check the feature map shapes with a starting width of 32 channels. For a quicker CPU training run, use the same architecture with a starting width of 8 or 16.
3. **Train and inspect predictions.** Use sparse categorical cross-entropy from logits. On held-out frames, report pixel accuracy and mean intersection over union, averaged across classes with a nonempty union. Display each input next to its true and predicted masks. Look for a class that the model often misses.

## Done when

- Your image–mask pairs stay aligned, and you can show a failure that the overall pixel accuracy does not make obvious.
