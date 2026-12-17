# Train two image classifiers in Keras

Build one CNN for smile detection and another to distinguish six hand signs.

## Setup

Use TensorFlow 2/Keras, h5py, and Matplotlib. Under Deep Learning Specialization → Course 4 → Week 1 → `labs/W1A2/datasets`, use `train_happy.h5` and `test_happy.h5` for smiles and `train_signs.h5` and `test_signs.h5` for hand signs. Read images and labels from `train_set_x`, `train_set_y`, `test_set_x`, and `test_set_y` in their respective files. The test files contain `list_classes`.

## Tasks

1. **Train the smile model.** Use Keras Sequential with one convolution block, 32 filters of size 7 × 7, batch normalization, ReLU, and 2 × 2 max pooling. Use normalized 64 × 64 RGB inputs and a single probability output. Check the label and output shapes on one batch.
2. **Train the hand-sign model.** Use the Functional API with two convolution blocks. Use 8 and 16 filters, sizes 4 × 4 and 2 × 2, and spatial sizes 8 × 8 and 2 × 2 after pooling. Use ReLU and six output probabilities. Check the feature map shapes and the loss for this task.
3. **Read the results.** Plot train and validation curves from both models, then evaluate them on their test sets. Look at mistakes from each and identify one recurring confusion.

## Done when

- Both models train from the supplied data and you can explain how their targets and outputs differ using one batch from each.
