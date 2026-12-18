# Draw a decision boundary through a flower

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Test whether a neural network can separate a pattern that a linear classifier struggles with.

## Setup

Use NumPy, Matplotlib, and scikit-learn. Create the flower with NumPy's default generator and seed 7.

- **Angles**. Use 200 equally spaced values in [0, 3.12] for class 0 and 200 in [3.12, 6.24] for class 1. Add Gaussian angle noise with standard deviation 0.15.
- **Radii**. Use four times the sine of four times the noisy angle. Add Gaussian radial noise with standard deviation 0.2.
- **Points**. Convert to Cartesian coordinates. Plot the two classes, then make a stratified 75/25 train/test split with seed 7.

![Input points for the two flower classes](../figures/dl-planar-flower.png)

## Tasks

1. **Fit a linear baseline.** Train logistic regression and draw its decision regions with the labeled points overlaid.
2. **Train a shallow network.** With examples in columns, write parameter initialization, forward propagation, binary cross-entropy, backpropagation, updates, and prediction in NumPy. Start with four tanh hidden units and one sigmoid output. Check weight and bias gradients on a small batch, then draw the network's decision regions using the same coordinate limits as the baseline.
3. **Change the hidden width.** Compare 1, 4, and 20 hidden units on the same split and training budget. Use a validation portion of the training split to choose a width. Plot its boundary and measure its test accuracy.

## Done when

- Your gradient check passes, and you can show where the chosen network draws a different boundary from the linear model.
