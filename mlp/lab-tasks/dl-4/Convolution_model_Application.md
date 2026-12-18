# Train two image classifiers in Keras

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Build one CNN for smile detection and another to distinguish six hand signs.

## Setup

Use TensorFlow 2/Keras, h5py, and Matplotlib. Under Deep Learning Specialization → Course 4 → Week 1 → `labs/W1A2/datasets`, use `train_happy.h5` and `test_happy.h5` for smiles and `train_signs.h5` and `test_signs.h5` for hand signs. Read `train_set_x` and `train_set_y` from the training files. Test files have `test_set_x`, `test_set_y`, and `list_classes`. Use 64 × 64 RGB inputs in [0, 1], and take each validation split from its training file.

## Tasks

1. **Train the smile model.** Use Keras Sequential with one convolution block, 32 filters of size 7 × 7, batch normalization, ReLU, and 2 × 2 max pooling. The feature map should stay at 64 × 64 until pooling, and the model should return one probability per image. Check the label and output shapes on one batch before training.
2. **Train the hand-sign model.** Use the Functional API with two convolution blocks and ReLU. Use 8 filters of size 4 × 4, then 16 filters of size 2 × 2. After each pooling operation the spatial shape should be 8 × 8, then 2 × 2. Return six probabilities per image. Check these shapes and your choice of loss on a batch before training.
3. **Read the results.** Plot train and validation curves from both models, then evaluate them on their test sets. Look at mistakes from each and identify one recurring confusion.

## Done when

- Both models train from the supplied data and you can explain how their targets and outputs differ using one batch from each.
