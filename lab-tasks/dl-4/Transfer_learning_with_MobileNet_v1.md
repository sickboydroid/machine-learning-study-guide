# Teach MobileNetV2 to recognize alpacas

Transfer visual features to a small binary dataset and test whether fine-tuning earns its extra training time.

## Setup

Use TensorFlow 2/Keras and Matplotlib. In Deep Learning Specialization → Course 4 → Week 2 → `labs/W2A2`, the labeled images are in `dataset/alpaca` and `dataset/not alpaca`. Local MobileNetV2 weights in `imagenet_base_model` include `with_top_mobilenet_v2_weights_tf_dim_ordering_tf_kernels_1.0_160.h5` and `without_top_mobilenet_v2_weights_tf_dim_ordering_tf_kernels_1.0_160_no_top.h5`. The ImageNet label lookup is `imagenet_class_index.json`.

## Tasks

### Examine the source model and build the destination task

- [ ] Make a reproducible 80/20 train/validation split, load 160 × 160 RGB images, and verify the folder-to-label mapping and split disjointness. Display representative labeled examples.
- [ ] Create training-only augmentation with random horizontal flips and small rotations. Visualize repeated augmented views of one example and confirm evaluation of an unchanged example is deterministic.
- [ ] Use the pretrained ImageNet classifier on alpaca and non-alpaca examples and inspect the top two labels. Inspect a MobileNetV2 bottleneck and the features produced by the version without its top. Record the input/output shapes and explain what part of the source classifier you can reuse.
- [ ] Build a Functional API model with in-model augmentation and MobileNetV2 input normalization, a frozen feature extractor, global average pooling, dropout, and one binary logit. Pick the loss and metric conventions explicitly. Inspect trainable variables and confirm that only the new head changes after one training step.

### Fine-tune the shared representation

- [ ] Train the frozen-head model for five epochs. Then unfreeze layers from index 120 onward while preserving inference behavior for the base model's batch normalization, and recompile with an Adam learning rate one tenth of the first phase.
- [ ] Continue training for five more epochs. Confirm that eligible weights now change and frozen layers remain unchanged. Plot validation loss and accuracy across both phases and mark the transition.
- [ ] Compare a head-only continuation for the same total budget against your fine-tuned run. Inspect hard validation examples in both classes and decide whether the extra trainable parameters paid off.

## Done when

- [ ] Your transferable classifier and training phases are reproducible from local files, with verified freezing behavior and a measured comparison against the head-only baseline.
