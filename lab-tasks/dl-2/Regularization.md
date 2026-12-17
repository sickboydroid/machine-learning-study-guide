# Keep the classifier from chasing every point

Train a classifier on two-dimensional positions and compare the failure modes of an unregularized boundary, L2 weight regularization, and dropout.

## Setup

Use NumPy, SciPy, and Matplotlib. Find `datasets/data.mat` under Deep Learning Specialization → Course 2 → Week 1 → `labs/W1A2`. Use `X` and `y` for training and `Xval` and `yval` for held-out assessment. Plot positions by class before training. Use a binary network with ReLU hidden widths 20 and 3 and a sigmoid output.

## Tasks

### Give each model the same problem

- [ ] Implement an unregularized forward pass, binary cross-entropy and backward pass, or use your own code from the previous exercises. Create a repeatable training run and record its loss, train and held-out accuracy, and decision regions.

### Implement and check both interventions

- [ ] Add L2 weight regularization to the training objective and to every weight gradient. The biases are exempt. Check that setting the penalty strength to zero recovers the baseline and use numerical gradient checks at a nonzero strength.
- [ ] Implement inverted dropout in both hidden layers, with configurable keep probability. Use a new dropout draw during each training update. Verify that the backward pass corresponds to the exact forward pass it is differentiating. Check an all-kept case and a deterministic test with known dropped positions.
- [ ] Support a deterministic inference path. Check that calling it twice gives the same result, even after training with dropout. Compare it with repeated training-mode calls on an identical batch.

### Investigate the tradeoff

- [ ] Compare the baseline, at least two L2 strengths, and at least two dropout keep probabilities. For each run report plain held-out loss, accuracy, weight magnitudes, and the gap between train and held-out accuracy. Put their decision boundaries on the same scale and explain how one extreme setting fails.
- [ ] Deliberately flip some training labels and rerun your comparison on that same perturbed training set while keeping held-out labels fixed. Describe which conclusions survive.

## Done when

- [ ] You can switch between all three models with one trainer, your checks isolate the effects on parameters and gradients, and your comparison includes both clean and corrupted training labels.
