# Keep the classifier from chasing every point

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Compare L2 and dropout to see whether either makes a classifier handle new points better.

## Setup

Use NumPy, SciPy, and Matplotlib. Find `datasets/data.mat` under Deep Learning Specialization → Course 2 → Week 1 → `labs/W1A2`. Train on `X` and `y` and assess on `Xval` and `yval`. Each position has two coordinates. Use a binary network with ReLU hidden widths 20 and 3 and one sigmoid output. Start by plotting the training positions by label.

## Tasks

1. **Train the baseline.** Fit the network without regularization and plot its decision boundary over the held-out points.
2. **Add L2 and dropout.** Extend the loss and weight gradients with L2, leaving biases exempt. Add inverted dropout and its backward pass for both hidden layers. Its training output should preserve the expected activation under random masking, and its inference output should be deterministic. Check that turning either feature off recovers the baseline and that backward results match a repeatable small test.
3. **Compare the three runs.** Train the baseline, an L2 model, and a dropout model under the same budget. Compare decision boundaries and the gaps between training and held-out accuracy.

## Done when

- Your tests cover both interventions, and you can show whether either improved held-out performance.
