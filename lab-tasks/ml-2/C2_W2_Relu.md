# Fit a sensor curve with ReLU

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Build a small network that follows a sensor's changing calibration curve.

## Setup

Use NumPy and Matplotlib. The calibration points in the figure define a target connected by straight lines.

![Four target points connected by straight lines from (0, 2) through (1, 0) and (2, 1) to (3, 4).](../figures/ml-relu-calibration.png)

## Tasks

1. **Compare activations.** Plot linear, sigmoid, and ReLU on the same axes from −6 to 6. Describe what happens on either side of zero.
2. **Match the curve.** Use one scalar input, three ReLU units in a single hidden layer, and an output that sums their activations. Choose the weights and biases so the network follows the calibration curve, then plot the target and predictions together.
3. **See what each unit contributes.** Plot the three hidden outputs and compare the network's fit with the best straight-line fit. Explain which parts of the curve the straight line misses.

## Done when

- Your ReLU curve matches the target within 0.000001 on a fine grid that includes all four given points.
