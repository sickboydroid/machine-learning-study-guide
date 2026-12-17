# Rescue a model that fails on new data

Diagnose overfitting on a regression problem and run a controlled neural-network comparison on six overlapping classes.

## Setup

Use NumPy, Matplotlib, scikit-learn, and TensorFlow. Generate data for both investigations.

- **Regression.** Use evenly spaced inputs from 0 through 49 and targets equal to the squared inputs multiplied by independent uniform draws from 0.65 to 1.35. Make datasets of 18 and 40 observations using seeds 2 and 5, then generate at least 750 further observations on the same range for the sample-size study.
- **Classification.** Use 800 Gaussian-blob examples, standard deviation 0.4, seed 2, and centers (−1, 0), (1, 0), (0, 1), (0, −1), (−2, 1), and (−2, −1). Keep the labels as integers.

## Tasks

### Investigate regression

- [ ] Implement half-MSE from scratch. Test exact predictions, a one-point error, and shape handling. Verify against scikit-learn using the same scale.
- [ ] With the 18 examples, use a reproducible train/test split and fit a degree-10 polynomial regressor. Plot its curve, the noiseless target, and the split assignments. Measure how the errors differ across the two sets.
- [ ] With the 40 examples, use a 60/20/20 train/validation/test split. Compare polynomial degrees 1–9 on validation error. Fix degree at 10 and compare unregularized regression against ridge strengths from 0.000001 to 100. Fit transforms inside each training run.
- [ ] For a degree-16 model, vary training size from 50 up to the largest usable training subset of the larger dataset. Keep a separate, fixed validation set for that study. Plot learning curves and discuss whether additional data changes the diagnosis.

### Investigate classifier capacity

- [ ] Implement a function that returns the fraction of wrong predictions from equally sized label vectors. Test it with all matching, all mismatching, and mixed labels.
- [ ] Use a fixed stratified training/validation/test split. Train a large network with ReLU layers of widths 120 and 40 and a small network with one ReLU hidden layer of width 6. Give both six logits and train both with sparse categorical cross-entropy.
- [ ] Add L2 regularization to the large network's hidden weights. Use strengths 0, 0.001, 0.01, 0.05, 0.1, 0.2, and 0.3. Keep the optimizer, training budget, split, and initialization protocol fixed.
- [ ] Compare training and validation classification error, then choose the final classifier and evaluate it on the test split. Plot the decision regions for the large, small, and selected regularized models against the validation observations.

## Done when

- [ ] The metric implementations pass independent checks, and your regression figures and classification plots document how the proposed fixes affect generalization.
- [ ] Your report records the chosen configurations before the final test measurements and explains any tradeoff between train and validation performance.
