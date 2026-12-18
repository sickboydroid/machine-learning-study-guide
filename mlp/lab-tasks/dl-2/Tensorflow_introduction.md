# Train a hand-sign classifier with TensorFlow

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Build and train a six-class classifier in your own TensorFlow training loop.

## Setup

Use TensorFlow 2, NumPy, h5py, and Matplotlib. Find `datasets/train_signs.h5` and `datasets/test_signs.h5` under Deep Learning Specialization → Course 2 → Week 3 → `labs/W3A1`. The arrays are `train_set_x` and `train_set_y` in the training file, and `test_set_x`, `test_set_y`, and `list_classes` in the test file. Take a validation split from the training file.

## Tasks

1. **Check the tensor basics.** Use TensorFlow to implement an affine transformation, sigmoid, and six-class one-hot encoding. Test automatic differentiation on a scalar objective and verify one update lowers it.
2. **Build the classifier.** Use pixels in [0, 1], with 12,288 values per flattened image. Create trainable layers of widths 25, 12, and 6 with Glorot normal initialization and ReLU in the hidden layers. Return six raw class scores (logits) per example. Sum the categorical cross-entropy from those logits across the batch, and check that subdividing a batch leaves its total loss unchanged.
3. **Train and evaluate.** Use Adam and `GradientTape` with batches of 32. Track average loss per example and validation accuracy over epochs. Evaluate on the test set and inspect the most frequently confused classes.

## Done when

- You can train from the HDF5 files and show the learning curves, a test confusion matrix, and a passing check for the batched loss.
