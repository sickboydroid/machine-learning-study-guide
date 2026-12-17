# Fit a sensor curve with ReLU

Build a small network that follows a sensor's changing calibration curve.

## Setup

Use NumPy and Matplotlib. Connect these points with straight lines to define the target on 0–3.

| Input | Target |
| ---: | ---: |
| 0 | 2 |
| 1 | 0 |
| 2 | 1 |
| 3 | 4 |

![The target calibration curve drops from (0, 2) to (1, 0), then rises through (2, 1) to (3, 4).](../figures/ml-relu-calibration.png)

## Tasks

1. **Compare activations.** Plot linear, sigmoid, and ReLU on the same axes from −6 to 6. Describe what happens on either side of zero.
2. **Match the curve.** Use one input, three ReLU units, and an output that sums their activations. Choose the weights and biases so the network follows the calibration curve, then plot the target and predictions together.
3. **See what each unit contributes.** Plot the three hidden outputs and compare the network's fit with the best straight-line fit. Explain which parts of the curve the straight line misses.

## Done when

- Your ReLU curve matches the target within 0.000001 on a fine grid that includes all four given points.
