# Restyle a photograph by optimizing its pixels

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Transfer the look of a painting to a photograph and see how the content and style losses change the result.

## Setup

Use TensorFlow 2/Keras, NumPy, Pillow, and Matplotlib. Find `images/louvre_small.jpg`, `images/monet.jpg`, and `pretrained-model/vgg19_weights_tf_dim_ordering_tf_kernels_notop.h5` under Deep Learning Specialization → Course 4 → Week 4 → `labs/W4A2`. Load VGG19 without its classification head using the local weights file. Use 160 × 160 RGB images and keep the candidate pixels as float values in [0, 1]. Use the same preprocessing for content, style, and candidate images.

## Tasks

1. **Build the losses.** Extract content features from `block5_conv4` and style features from `block1_conv1` through `block5_conv1`. Implement content loss, per-layer style loss based on a Gram matrix (relationships between feature channels), and a weighted objective. Test that comparing identical feature maps gives zero loss.
2. **Optimize the candidate image.** Start with a seeded noisy copy of the photo. Implement an Adam step that changes only those pixels and keeps their values in the valid image range. Check that the VGG19 weights stay fixed.
3. **Compare the rendered results.** Run content-only, style-only, and combined optimization from the same starting pixels. Compare after the same number of steps. For a quick run, save outputs at 20 and 60 updates before deciding whether to run longer. Look for changes in layout and texture.

## Done when

- Your loss checks pass and the three images give you a concrete example of what each objective changes.
