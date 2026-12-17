# Label the road one pixel at a time

Train a U-Net and compare its predicted road-scene masks with the true masks.

## Setup

Use TensorFlow 2/Keras, Pillow, and Matplotlib. Under Deep Learning Specialization → Course 4 → Week 3 → `labs/W3A2`, pair PNGs in `data/CameraRGB` and `data/CameraMask` by filename. The red channel stores the integer class IDs, which range from 0 to 22. Work at 96 × 128 and hold out a consecutive set of frames for validation.

![A 96 by 128 RGB image pairs with a class-ID mask and the model returns 23 scores per pixel](../figures/dl-unet-shapes.png)

## Tasks

1. **Check the paired images.** Prepare normalized RGB inputs and integer masks. Show an image and its aligned mask and check that resizing has introduced no extra class IDs.
2. **Build the U-Net.** Implement a reusable encoder block with convolution, optional dropout and pooling, and a decoder block with learned upsampling and its matching skip input. Assemble four downsampling and four upsampling stages, starting at 32 channels, and return 23 logits per pixel. Audit the shapes where encoder and decoder features meet.
3. **Train and inspect predictions.** Use sparse categorical cross-entropy from logits. On held-out frames, measure pixel accuracy and mean intersection over union, and display image, true mask, and predicted mask together. Look for a class that the model often misses.

## Done when

- Your image–mask pairs stay aligned, and you can show a failure that the overall pixel accuracy does not make obvious.
