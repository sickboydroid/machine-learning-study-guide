# Decide which server measurements warrant an alert

Fit an unsupervised density model and choose when to flag unusual server behavior using labeled validation observations.

## Setup

Use NumPy and Matplotlib. Load the arrays from `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 1/Week 1 Programming Assignment/Anomaly Detection Programming Assignment/data/`.

| Part | Training observations | Validation observations | Validation labels |
| --- | --- | --- | --- |
| 1, throughput and latency | `X_part1.npy` | `X_val_part1.npy` | `y_val_part1.npy` |
| 2, eleven measurements | `X_part2.npy` | `X_val_part2.npy` | `y_val_part2.npy` |

Label 1 denotes an anomaly. The training observations have no labels.

## Tasks

### Fit and verify a density model

- [ ] Inspect shapes and feature distributions. Plot the two-feature training data with throughput (Mb/s) and latency (ms) on the axes.
- [ ] Implement an independent Gaussian model per column. Return a mean and maximum-likelihood variance vector from the training matrix, and one joint density score per observation. Check the parameter estimates on a hand-built fixture and verify that scoring low-density or constant-column cases follows your documented behavior.
- [ ] Overlay fitted density contours on the two-feature scatter plot. Explain where the model assigns low scores by referring to the observed points and contours.

### Turn a score into an alert

- [ ] Implement a routine that accepts validation labels and scores and returns the threshold and best validation F1. Define the comparison direction, tie policy, and behavior if a threshold predicts no positives. Verify with manual counts on a small fixture.
- [ ] Apply the chosen threshold to the two-feature training observations and mark the flagged points. Record validation precision, recall, F1, and training alert count. Compare the selected setting to two alternatives with different alert volumes.
- [ ] Repeat the entire fit and threshold selection on the eleven-feature arrays. Compare density scoring with log-density scoring and verify the alert decisions agree when the scores and thresholds are on corresponding scales.

## Done when

- [ ] You have separate thresholds and validation metrics for the two models, and the eleven-feature run produces usable scores throughout.
- [ ] Your results distinguish validation performance from how many unlabeled training records are flagged.
