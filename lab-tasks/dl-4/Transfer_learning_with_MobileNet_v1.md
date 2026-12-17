# Teach MobileNetV2 to recognize alpacas

Find out whether fine-tuning a pretrained alpaca classifier improves it over training the classifier head alone.

## Setup

Use TensorFlow 2/Keras and Matplotlib. Find `dataset/alpaca` and `dataset/not alpaca` in Deep Learning Specialization → Course 4 → Week 2 → `labs/W2A2`. The `imagenet_base_model` folder contains `with_top_mobilenet_v2_weights_tf_dim_ordering_tf_kernels_1.0_160.h5`, `without_top_mobilenet_v2_weights_tf_dim_ordering_tf_kernels_1.0_160_no_top.h5`, and `imagenet_class_index.json`. Use 160 × 160 RGB images and a seeded 80/20 train/validation split.

## Tasks

1. **Inspect the existing model.** Run the pretrained ImageNet classifier on an alpaca and a non-alpaca photo and compare the top labels. Confirm your new dataset's two labels independently.
2. **Train a new head.** Build a Functional API model with training-only flips and rotations, MobileNetV2 preprocessing, a frozen base, global average pooling, dropout, and one binary logit. Train for five epochs and confirm only the head changes.
3. **Fine-tune and compare.** Starting from the trained head, allow MobileNetV2 layers from index 120 onward to update while its batch normalization stays in inference mode. Recompile with one tenth of the previous learning rate. Compare five more epochs of fine-tuning with five more epochs of head-only training on the same validation data.

## Done when

- You can show which weights changed in each phase and whether fine-tuning improved validation accuracy.

## Optional challenge

Pick six validation images where the subject is clearly visible. Crop each image around the subject, then compare your frozen-head and fine-tuned models on the original and cropped versions. Which prediction changes most when you remove some background?
