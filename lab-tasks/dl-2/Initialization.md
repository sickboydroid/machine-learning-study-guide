# Start the same network three ways

Run a controlled experiment on two interleaved circles. Use learning curves and decision boundaries to diagnose how the starting weights change training.

## Setup

Use NumPy, Matplotlib, and scikit-learn. Generate 300 training and 100 test points with `make_circles`, factor 0.8, noise 0.05, and seeds 1 and 2 respectively. Use a fully connected binary classifier with hidden widths 10 and 5, ReLU hidden activations, and a sigmoid output.

## Tasks

### Separate initialization from the training loop

- [ ] Implement three interchangeable weight initializers for every declared layer width. Use zeros, centered Gaussian weights with standard deviation 10, and He normal initialization. Use zero biases for all three.
- [ ] Check weight and bias shapes, reproducibility given the same seed, and the distributions of weights at several input widths. Compare the observed standard deviations to your own expectations.
- [ ] Write one training loop that accepts any of these initializers. Keep architecture, data, loss, optimizer, learning rate, and update budget fixed. Measure initial predictions, losses, and gradient magnitudes for each hidden layer.

### Account for three different training runs

- [ ] Train all three cases and record comparable loss curves and train/test accuracy. Overlay each decision boundary on the same test points. Repeat the two stochastic cases with multiple seeds.
- [ ] Use hidden-unit activations and gradients to explain concrete differences among the runs. Include one comparison at initialization and one after training. Explain what you observed about parameter symmetry and whether changing only the training duration addresses the behavior you found.

## Done when

- [ ] Each initializer can be selected independently and your report connects measurable properties of the starting weights and gradients to the final performance.
