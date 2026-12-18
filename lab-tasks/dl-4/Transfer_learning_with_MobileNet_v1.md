# Teach MobileNetV2 to recognize alpacas

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Find out whether fine-tuning ImageNet features improves alpaca recognition over training the classifier head alone.

## Setup

Use TensorFlow 2/Keras and Matplotlib. Find `dataset/alpaca` and `dataset/not alpaca` in Deep Learning Specialization → Course 4 → Week 2 → `labs/W2A2`. Use 160 × 160 RGB images and an 80/20 train/validation split with seed 42. Under `imagenet_base_model/`, choose the local asset for the model you are using.

| Use | Local file |
| --- | --- |
| ImageNet classification | `with_top_mobilenet_v2_weights_tf_dim_ordering_tf_kernels_1.0_160.h5` |
| Frozen feature extractor | `without_top_mobilenet_v2_weights_tf_dim_ordering_tf_kernels_1.0_160_no_top.h5` |
| ImageNet label names | `imagenet_class_index.json` |

## Tasks

1. **Inspect the existing model.** Run the pretrained ImageNet classifier with MobileNetV2 preprocessing on an alpaca photo and a non-alpaca photo. Compare the top labels, then record which folder corresponds to each label in your binary dataset.
2. **Train a new head.** Build a Functional API model with training-only flips and rotations, MobileNetV2 preprocessing, a frozen base, global average pooling, dropout, and one binary logit. Train for five epochs and verify that a frozen weight stays unchanged while a head weight changes.
3. **Fine-tune and compare.** Save the weights at the end of head training. From that same checkpoint, run five more epochs of head-only training and five epochs of fine-tuning. For fine-tuning, enable updates from MobileNetV2 layer index 120 onward, keep its batch normalization in inference mode, and recompile with one tenth of the previous learning rate. Compare both runs on the same validation set.

## Done when

- You can show which weights changed in each phase and whether fine-tuning improved validation accuracy.

## Optional challenge

Pick six validation images where the subject is clearly visible. Crop each image around the subject, then compare your frozen-head and fine-tuned models on the original and cropped versions. Which prediction changes most when you remove some background?
