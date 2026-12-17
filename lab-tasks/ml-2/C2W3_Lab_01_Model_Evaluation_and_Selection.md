# Run a fair model selection tournament

Compare polynomial and neural regressors, then use the same selection protocol on a binary classification problem.

## Setup

Use NumPy, Matplotlib, scikit-learn, and TensorFlow. Use the two headerless files in `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 3/labs/data/`.

| File | Inputs | Target |
| --- | --- | --- |
| `data_w3_ex1.csv` | First column | Second column, a real number |
| `data_w3_ex2.csv` | First two columns | Third column, a binary label |

Use a reproducible 60% training, 20% validation, and 20% test split for each dataset. Stratify the classification splits.

## Tasks

### Select a polynomial regressor

- [ ] Visualize the regression splits. Fit a scaled linear baseline and implement half the mean squared error. Compare your metric with the library value under the same convention.
- [ ] Compare degrees 1 through 10 with polynomial feature expansion and standardization fitted on training data. Plot training and validation errors versus degree and select the degree using validation error.
- [ ] Save the selected model together with its feature transforms. Report its test error and plot its prediction curve over the observations.

### Select neural networks

- [ ] Train three neural regressors on the same standardized single input. Use ReLU hidden layers with widths (25, 15), (20, 12, 12, 20), and (32, 16, 8, 4, 12), with one linear output per network. Compare training and validation half-MSE and record the selected network's test result.
- [ ] Train binary classifiers on the two-feature dataset with the same three hidden architectures. Use one logit per observation and binary cross-entropy. Convert scores to class labels at a probability threshold of 0.5 and calculate the fraction of errors independently of the training loss.
- [ ] Compare candidate classifiers by validation error, then report the winner's test error and confusion matrix. Inspect at least one validation example where two candidates produce different classifications, if one exists.

## Done when

- [ ] Your tables give the training and validation metrics for every candidate and the test results for the recorded winners.
- [ ] You can reconstruct exactly which preprocessing was fitted on which rows, and your metric checks catch shape mismatches and label broadcasting.
