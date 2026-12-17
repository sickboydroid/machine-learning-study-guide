# Train a hand-sign classifier with TensorFlow

Build and train a six-class classifier in your own TensorFlow training loop.

## Setup

Use TensorFlow 2, NumPy, h5py, and Matplotlib. Find `datasets/train_signs.h5` and `datasets/test_signs.h5` under Deep Learning Specialization → Course 2 → Week 3 → `labs/W3A1`. Read `*_set_x` and `*_set_y` with the corresponding `train` or `test` prefix. Class names are in the test file's `list_classes`.

## Tasks

1. **Check the tensor basics.** Use TensorFlow to implement an affine transformation, sigmoid, and six-class one-hot encoding. Test automatic differentiation on a scalar objective and verify one update lowers it.
2. **Build the classifier.** Flatten each 64 × 64 RGB image into scaled inputs. Create trainable parameters using Glorot normal initialization for widths 12,288 → 25 → 12 → 6. Use ReLU in the hidden layers and sum the categorical cross-entropy computed from logits across a batch. Check the input, label, and output shapes.
3. **Train and evaluate.** Use Adam and `GradientTape` with batches of 32. Track average loss per example and validation accuracy over epochs. Evaluate on the test set and inspect the most frequently confused classes.

## Done when

- You can train from the HDF5 files and show the learning curves, a test confusion matrix, and a passing check for the batched loss.
