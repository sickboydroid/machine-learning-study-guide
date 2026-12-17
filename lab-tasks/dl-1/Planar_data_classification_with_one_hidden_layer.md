# Draw a decision boundary through a flower

Compare a linear classifier with a one-hidden-layer network on a pattern whose class regions curl around each other.

## Setup

Use NumPy, Matplotlib, and scikit-learn. Work in a fresh notebook. For a reproducible two-class flower, use NumPy's default random generator with seed 7. For class 0, take 200 equally spaced angles in [0, 3.12]. For class 1, take 200 in [3.12, 6.24]. Add independent Gaussian angle noise with mean 0 and standard deviation 0.15. Set each radius to four times the sine of four times its noisy angle, then add independent Gaussian radial noise with mean 0 and standard deviation 0.2. Convert to Cartesian coordinates. Use a stratified 75/25 train/test split with seed 7.

## Tasks

### Make the linear model compete

- [ ] Plot the data, check the number of examples and labels, and fit a logistic-regression baseline. Draw its labeled decision regions and report both train and test accuracy.

### Build a network from NumPy primitives

- [ ] Use columns for examples. Infer the input and output widths from the features and labels and start with four hidden units.
- [ ] Initialize a small random weight matrix and a zero bias column for each layer. Implement a tanh hidden layer and a sigmoid output layer. Return the probabilities and the intermediate values you need for the backward pass.
- [ ] Calculate scalar mean binary cross-entropy, implement parameter gradients for both layers, and verify them numerically on a small batch. Implement one gradient-descent update and check the updated parameter shapes.
- [ ] Train the model in a reusable function and return boolean or binary predictions on unseen points. Plot the training loss, and show the learned decision regions with test points overlaid.

### See when width matters

- [ ] Train widths 1, 2, 3, 4, 5, 10, 20, and 50 under the same split and training budget. Record training and test accuracy and compare the boundaries of a narrow model, a middle-width model, and the widest model. Use another seed to check whether your main conclusion holds.
- [ ] Repeat the benchmark on 400 noisy circles and 400 noisy moons from scikit-learn, each with noise 0.15 and seed 17. Also try 400 points from three Gaussian blobs, merging two cluster labels into one class, and 400 points from two Gaussian quantile classes. Use two features and seed 17 for both. Identify a pattern on which your chosen width needs revisiting.

## Done when

- [ ] Your report includes verified backpropagation, directly comparable boundaries for the two models, and a width recommendation backed by results across more than one dataset.
