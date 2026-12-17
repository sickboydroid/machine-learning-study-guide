# Train a hand-sign classifier with a custom TensorFlow loop

Use TensorFlow for tensors and automatic differentiation while keeping ownership of the model parameters and training steps.

## Setup

Use TensorFlow 2, NumPy, h5py, and Matplotlib. Under Deep Learning Specialization → Course 2 → Week 3 → `labs/W3A1`, load `datasets/train_signs.h5` and `datasets/test_signs.h5`. Read `train_set_x` and `train_set_y` from the first and `test_set_x`, `test_set_y`, and `list_classes` from the second. There are six classes and images are 64 × 64 RGB.

## Tasks

### Check the tensor contracts

- [ ] Build a reproducible affine transformation with a fixed input and trainable tensors. Exercise TensorFlow sigmoid on scalars and arrays, and one-hot encode a single label as a length-six tensor. Extend the encoding to a batch and check that each example maps back to its original label.
- [ ] Create a small scalar optimization example using automatic differentiation. Compare a gradient computed with `GradientTape` to an independent value and demonstrate that one update reduces the objective.
- [ ] Display labeled images. Build a TensorFlow data pipeline with flattened float inputs scaled to [0, 1] and six-class one-hot labels. Ensure image and label pairing survives batching and shuffling.

### Train from logits

- [ ] Create trainable matrices and biases for widths 12,288 → 25 → 12 → 6 using Glorot normal initialization. Implement a forward pass with ReLU in the two hidden layers and one set of six logits for each example.
- [ ] Implement categorical cross-entropy that takes logits and returns the **sum** of per-example losses for a mini-batch. Test it on identical logits across all classes and test that regrouping the same examples does not change their total loss.
- [ ] Train with Adam in a custom `GradientTape` loop using batches of 32. Report mean epoch loss by example count and track per-epoch accuracy. Take a validation split from the training data to compare runs. Keep the provided test set for a final evaluation.
- [ ] Plot loss and accuracy over training and validation epochs. Build a test-set confusion matrix and inspect predictions for two classes the model tends to confuse.

## Done when

- [ ] Your run starts from raw HDF5 files, checks the math and shapes at every interface, and produces a final accuracy and error analysis with your own training loop.
