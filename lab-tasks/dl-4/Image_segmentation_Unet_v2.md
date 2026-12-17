# Label the road one pixel at a time

Train a U-Net that labels road-scene pixels. Compare what you learn from the aggregate accuracy with what you can actually see in the masks.

## Setup

Use TensorFlow 2/Keras, Pillow or imageio, and Matplotlib. Find `data/CameraRGB` and `data/CameraMask` under Deep Learning Specialization → Course 4 → Week 3 → `labs/W3A2`. Match PNG files by basename. In the masks the red channel stores the integer class ID. There are 23 output classes. Use 96 × 128 RGB images and preserve integer mask labels.

## Tasks

### Build the paired data pipeline

- [ ] Count matched image–mask pairs, detect missing or duplicate partners, and plot three pairs as image, mask, and overlay. Confirm image and mask geometry agrees before and after preprocessing.
- [ ] Hold out a contiguous block of ordered frames for validation to reduce near-duplicate overlap. Prepare batches of normalized RGB images and class-ID masks. Confirm that resizing a mask introduces no new class IDs.
- [ ] Plot class frequencies and the most common class baseline. Record any classes that disappear in your validation block before comparing per-class metrics.

### Build the encoder and decoder

- [ ] Implement a reusable encoder block with two 3 × 3 ReLU convolutions, optional dropout, and optional 2 × 2 max pooling. Return both the features passed to the next stage and the same-resolution features reserved for the skip connection.
- [ ] Implement a decoder block that doubles height and width with a learned transposed convolution, concatenates the matching encoder features, and applies two 3 × 3 ReLU convolutions. Audit shapes with an encoder feature map of 24 × 32 and a decoder input of 12 × 16.
- [ ] Build four downsampling stages followed by a bottleneck, then four upsampling stages. Start at 32 channels and double the width at each downsampling step. Use dropout in the two deepest blocks. At full resolution, add one 3 × 3 ReLU convolution with 32 filters and a 1 × 1 output layer with 23 logits per pixel. Verify the geometry and loss contract on a small batch before the full run.

### Evaluate the pixels that matter

- [ ] Train with sparse categorical cross-entropy from logits. Plot the learning history and evaluate pixel accuracy and mean intersection over union on held-out frames. Show original image, target mask, and predicted mask for both strong and weak examples.
- [ ] Compare a short training run of a smaller U-Net with and without encoder–decoder shortcuts under the same budget. Inspect thin structures, boundaries, and minority classes, and report what the per-class numbers miss or reveal.

## Done when

- [ ] You can reproduce the split and show end-to-end tensor checks, a trained segmentation model, visualized predictions, and metrics that distinguish common from rare classes.
