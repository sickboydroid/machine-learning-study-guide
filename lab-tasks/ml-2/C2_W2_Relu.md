# Build a piecewise calibration curve with ReLU

Use a three-unit network to reproduce a sensor's piecewise response, then establish what changes when the hidden activation changes.

## Setup

Use NumPy and Matplotlib in a new notebook or script. Build a target by connecting these calibration points with straight lines.

| Input | Target |
| ---: | ---: |
| 0 | 2 |
| 1 | 0 |
| 2 | 1 |
| 3 | 4 |

Use a dense grid on the interval from 0 to 3 that includes both interior calibration points.

## Tasks

### Compare activation responses

- [ ] Evaluate linear, sigmoid, and ReLU activations on the same grid of preactivation values from −6 to 6. Plot the three curves with shared axes and annotate their behavior at zero and at both ends of the range.
- [ ] Implement a network with one scalar input, three ReLU hidden units, and a fixed linear output that sums the hidden outputs. Choose all three weights and biases to reproduce the full calibration curve.
- [ ] Plot the target and network output together. For each hidden unit, plot its preactivation and activation against the input. Identify where each unit changes the slope of the output.

### Compare what the network can express

- [ ] Replace the hidden activations with linear functions and find the best fit for that network. Compare the maximum absolute error and residual pattern against the ReLU fit.
- [ ] Change one learned bias while keeping all other weights and biases fixed. Measure which interval breaks move and explain the result from the unit traces.

## Done when

- [ ] The ReLU model matches the target to within 0.000001 across the full grid, including points between the calibration inputs.
- [ ] Your plots and residual comparison explain why changing hidden activations changes which shapes the model can represent.
