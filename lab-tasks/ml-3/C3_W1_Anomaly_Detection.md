# Find unusual server measurements

Fit a model of normal server behavior and use labeled examples to decide when it should raise an alert.

## Setup

Use NumPy and Matplotlib. Work in `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 1/Week 1 Programming Assignment/Anomaly Detection Programming Assignment/data/`.

| Data | Unlabeled training | Validation | Validation labels |
| --- | --- | --- | --- |
| Throughput and latency | `X_part1.npy` | `X_val_part1.npy` | `y_val_part1.npy` |
| Eleven measurements | `X_part2.npy` | `X_val_part2.npy` | `y_val_part2.npy` |

Label 1 means anomaly.

## Tasks

1. **Give each point a score.** Fit a Gaussian distribution to each of the two training features. Combine them into one density score per point and plot the score as contours over the training data.
2. **Choose the alert threshold.** Write a function that picks the density cutoff with the best validation F1. Test it on a few hand-checked labels and scores, then mark the flagged points on your training plot.
3. **Repeat with more features.** Fit and score the eleven-feature data and pick its threshold separately. Compare the two runs' validation F1 and the number of unlabeled training rows flagged.

## Done when

- Each dataset has a fitted model and a cutoff chosen using its own validation labels.
