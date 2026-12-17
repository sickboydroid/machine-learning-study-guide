# Train a cat detector with one neuron

Build an image classifier using NumPy. Your evaluation should show when a classifier that looks good on training data can still make confident mistakes.

## Setup

Use NumPy, Matplotlib, h5py, and Pillow. In the Deep Learning Specialization exercise folder, go to Course 1 → Week 2 → `labs/W2A2 - Logistic Regression with a Neural Network Mindset`. Read `datasets/train_catvnoncat.h5` with keys `train_set_x` and `train_set_y` and `datasets/test_catvnoncat.h5` with keys `test_set_x`, `test_set_y` and `list_classes`. The images are 64 × 64 RGB. Reserve the official test split for final evaluation.

## Tasks

### Go from pixels to predictions

- [ ] Display a labeled example from each class. Report the example counts and class balance for both files.
- [ ] Produce a feature matrix with one image per column, scaled pixels in [0, 1], and a matching label row. Reconstruct a sample from its column to check that your feature order is consistent.
- [ ] Implement a sigmoid that accepts a batch and a parameter initializer that returns a zero weight column and a scalar bias. For a batch, return binary cross-entropy and the separate gradients for the weights and bias. Compare both gradients against numerical estimates on a tiny fixture you can inspect by hand.
- [ ] Train with gradient descent. Expose the learning rate and iteration budget, return the final parameters and loss history, and write a prediction routine that returns a label row at a probability threshold of 0.5. Compose these pieces into one callable model workflow.

### Evaluate the detector

- [ ] Create a validation subset from the training file. Compare at least three learning rates on an identical split and plot their loss histories. Choose one using the validation results and report your choice before evaluating on the official test split.
- [ ] Report training and test accuracy alongside the majority-class baseline. Display several mistakes with the predicted probability and true label. Identify a pattern you actually see in the errors.
- [ ] Run inference on a cat photo and a non-cat photo of your choice. Record the two probabilities and explain how you ensured the image preparation matches training.

## Done when

- [ ] Your gradient check, learning-rate comparison, held-out results, and two new-image predictions all reproduce from a fresh session.
