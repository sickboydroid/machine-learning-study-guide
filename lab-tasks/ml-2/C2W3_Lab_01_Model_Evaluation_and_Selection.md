# Choose models using held-out data

Pick a regression and classification model using validation results, then see how each choice holds up on test data.

## Setup

Use NumPy, Matplotlib, scikit-learn, and TensorFlow. Load these headerless files in `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 3/labs/data/`.

| File | Inputs | Target |
| --- | --- | --- |
| `data_w3_ex1.csv` | First column | Second column, a number |
| `data_w3_ex2.csv` | First two columns | Third column, a binary label |

Make 60% training, 20% validation, and 20% test splits. For classification, keep a similar mix of the two labels in each split. Fit all preprocessing on training data.

![Use the 60% training split to fit models, the 20% validation split to choose a model, and the 20% test split to score the final choice.](../figures/ml-data-splits.png)

## Tasks

1. **Choose a curve.** Fit polynomial regressions of degrees 1, 3, and 10. Plot half the mean squared error for training and validation, then choose a degree from the validation results.
2. **Compare with a neural network.** Fit two neural regressors of different sizes. Use validation error to choose a finalist and compare it with your chosen polynomial on test data.
3. **Choose a classifier the same way.** Fit a small and a larger neural network, each with one output score. Predict the positive class at probability 0.5 or above. Choose the model with fewer wrong validation labels, then count its wrong test labels.

## Done when

- You can point to the validation result behind each choice and report the chosen models' test results separately.

## Optional challenge

Make three near-copies of each regression row by adding a little noise to its input and keeping its target. Compare a random row split with a split that keeps copies with their original row. Which validation score would you trust, and why?
