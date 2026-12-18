# Find unusual server measurements

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Fit a model of normal server behavior and use labeled examples to decide when it should raise an alert.

## Setup

Use NumPy and Matplotlib. Work in `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 1/Week 1 Programming Assignment/Anomaly Detection Programming Assignment/data/`.

| Data | Unlabeled training | Validation | Validation labels |
| --- | --- | --- | --- |
| Throughput and latency | `X_part1.npy` | `X_val_part1.npy` | `y_val_part1.npy` |
| Eleven measurements | `X_part2.npy` | `X_val_part2.npy` | `y_val_part2.npy` |

Validation label 1 means anomaly. Throughput is in megabits per second and latency is in milliseconds.

## Tasks

1. **Give each point a score.** Estimate a mean and variance for each training feature. Give each row one joint Gaussian density score, treating the features as independent. Plot the scores as contours over the two-feature training data.
2. **Choose the alert threshold.** Flag points with a density score below a cutoff. Write a function that chooses the cutoff with the best validation F1 for the anomaly class. Test with hand-checked labels and scores, then mark the flagged points on your training plot.
3. **Repeat with more features.** Fit and score the eleven-feature data and pick its threshold separately. Compare the two runs' validation F1 and the number of unlabeled training rows flagged.

## Done when

- Your report gives a cutoff, validation F1, and training alert count for each dataset.
