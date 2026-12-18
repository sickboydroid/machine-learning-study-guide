# Choose models using held-out data

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Pick a regression and classification model using validation results, then see how each choice holds up on test data.

## Setup

Use NumPy, Matplotlib, scikit-learn, and TensorFlow. Load these headerless files in `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 3/labs/data/`.

| File | Inputs | Target |
| --- | --- | --- |
| `data_w3_ex1.csv` | First column | Second column, a number |
| `data_w3_ex2.csv` | First two columns | Third column, a binary label |

Use the split shown below for both datasets. For classification, keep a similar mix of the two labels in each split. Fit any scaling on the training data.

![Use the 60% training split to fit models, the 20% validation split to choose a model, and the 20% test split to score the final choice.](../figures/ml-data-splits.png)

## Tasks

1. **Choose a curve.** Include a straight-line baseline and fit polynomial regressions of degrees 2, 3, 6, and 10. Plot half the mean squared error for training and validation. Choose the degree with the lowest validation error.
2. **Compare with a neural network.** Fit two networks with a single linear output and mean squared error. Try ReLU hidden widths (8) and (25, 15). Choose a network by validation error, then compare it with the chosen polynomial on test data using the same metric.
3. **Choose a classifier the same way.** Fit the same small and larger network designs on the classification data using binary cross-entropy for logits. Predict class 1 at probability 0.5 or above. Compare the fraction of wrong labels on validation data and report that measure on test data for the winner.

## Done when

- You can point to the validation result behind each choice and report the chosen models' test results separately.

## Optional challenge

Make three near-copies of each regression row by adding a little noise to its input and keeping its target. Compare a random row split with a split that keeps copies with their original row. Which validation score would you trust, and why?
