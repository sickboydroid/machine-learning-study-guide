# Train a cat detector with one neuron

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a logistic classifier in NumPy and see which photos it gets wrong.

## Setup

Use NumPy, Matplotlib, h5py, and Pillow. The data is under Deep Learning Specialization → Course 1 → Week 2 → `labs/W2A2 - Logistic Regression with a Neural Network Mindset/datasets`. Start by opening the two files and printing the image and label shapes.

| File | Images | Labels |
| --- | --- | --- |
| `train_catvnoncat.h5` | `train_set_x` | `train_set_y` |
| `test_catvnoncat.h5` | `test_set_x` | `test_set_y` |

The test file's `list_classes` maps label IDs to names. Take a validation split from training. Save the test file for the final accuracy comparison.

## Tasks

1. **Prepare the photos.** Display a labeled image from each class. Make each 64 × 64 RGB image a column of pixels in [0, 1]. Check that you can reconstruct one image from its column and match it to its original label.
2. **Build and train the classifier.** Implement sigmoid, zero initialization, binary cross-entropy, gradients for both weights and bias, and a training loop with thresholded predictions. Check the gradients on a small batch and use training loss curves to compare three learning rates on a validation split.
3. **Check new photos.** Compare training and test accuracy with a majority-class baseline. Look at several errors with their predicted probabilities. Classify a new photo using the same image size, color channels, and scaling as training.

## Done when

- Your gradient check passes and your report shows how learning rate changed training.
- You can point to a kind of photo the trained classifier finds difficult.
