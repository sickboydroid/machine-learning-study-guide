# Restyle a photograph by optimizing its pixels

Keep the composition of a photograph and borrow textures from a painting. Use three different objectives to see how each part of the loss appears in the rendered image.

## Setup

Use TensorFlow 2/Keras, NumPy, Pillow, and Matplotlib. In Deep Learning Specialization → Course 4 → Week 4 → `labs/W4A2`, use `images/louvre_small.jpg` for content and `images/monet.jpg` for style. Use VGG19 without its classification head and load `pretrained-model/vgg19_weights_tf_dim_ordering_tf_kernels_notop.h5`. Start at 160 × 160 RGB for a shorter run. Use one consistent image-value convention across all inputs and keep a separate conversion for display.

## Tasks

### Name and test the objective terms

- [ ] Build a frozen feature extractor with a content output at `block5_conv4` and style outputs at `block1_conv1` through `block5_conv1`. Record each tensor's spatial and channel dimensions.
- [ ] Implement normalized content loss between two activation maps. Check exact agreement and a changed activation map. Implement the Gram matrix for feature channels and test its shape, symmetry, and response to a permutation of spatial positions.
- [ ] Implement a normalized style loss for one layer and the weighted total for multiple layers. Check exact matches for each layer and confirm changing one layer changes only its contribution. Add content and style terms to one scalar objective with configurable weights.

### Optimize and compare the generated images

- [ ] Start from a reproducible noisy copy of the content image. Cache the fixed target features. Implement one Adam step that changes only the candidate image, maintains a valid pixel range, and leaves the pretrained weights intact. Write a test that checks those boundaries and confirms a loss gradient reaches the image.
- [ ] Run content-only, style-only, and combined optimization for the same number of steps from the same starting pixels. Save the starting image, a midpoint, and the ending image for each condition. Plot both component losses against iteration.
- [ ] Repeat the combined run using another style image. Compare texture, color, and composition across conditions and cite specific regions in your outputs when describing the tradeoff.

## Done when

- [ ] Your tests distinguish the three objective terms, your optimization updates pixels alone, and your comparison includes intermediate renderings plus a final comparison for both style images.
