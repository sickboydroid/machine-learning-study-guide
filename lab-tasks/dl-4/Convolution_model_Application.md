# Train two image classifiers with Keras

Build a compact binary CNN for smile detection and a multiclass CNN for hand-sign digits. Audit the different contracts before comparing the training histories.

## Setup

Use TensorFlow 2/Keras, h5py, NumPy, and Matplotlib. Under Deep Learning Specialization → Course 4 → Week 1 → `labs/W1A2/datasets`, use the `train_happy.h5` / `test_happy.h5` pair and the `train_signs.h5` / `test_signs.h5` pair. For both sets the training arrays are `train_set_x` and `train_set_y` and the test arrays are `test_set_x` and `test_set_y`. Read `list_classes` in each test file. Images are 64 × 64 RGB.

## Tasks

### Build and audit the models

- [ ] Display examples for each task, check class counts and image scaling, and allocate validation subsets from the training data. Keep the official test data for final evaluation.
- [ ] Build a Sequential binary classifier with one 32-filter convolution block, batch normalization, ReLU, and 2 × 2 max pooling. Use a 7 × 7 convolution and keep a 64 × 64 feature map before pooling. Produce one probability per image.
- [ ] Build a Functional API six-class classifier with two convolution blocks. Use 8 and 16 filters, kernel sizes 4 × 4 and 2 × 2, and pooling that reduces 64 × 64 to 8 × 8 and then 2 × 2. Use ReLU and produce a six-class probability vector for each image.
- [ ] Report layer shapes and trainable parameter counts just before and after each pooling stage and at the output. Justify each output, target representation, and training loss as a matched set.

### Train, evaluate, and compare

- [ ] Train both models and plot their training and validation losses and accuracies from the recorded histories. Choose the evaluation checkpoint for each from its validation history.
- [ ] Evaluate the binary model with a confusion matrix and inspect the photos behind one error of each kind. Evaluate the hand-sign model per class and show the two most frequently confused labels with examples.
- [ ] Reduce one pooling window in the hand-sign CNN and compare how the change affects geometry, parameter counts, validation accuracy, and runtime under the same training budget.

## Done when

- [ ] You can rerun both models from the raw datasets and present architecture checks, labeled learning curves, and a comparison of how the pooling change affected the six-class task.
