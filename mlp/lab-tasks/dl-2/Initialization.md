# Start the same network three ways

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Find out how zero, large random, and He initialization change what the same network learns.

## Setup

Use NumPy, Matplotlib, and scikit-learn. Generate 300 training and 100 test points with `make_circles`, factor 0.8, noise 0.05, and seeds 1 and 2 respectively. Use a binary classifier with ReLU hidden widths 10 and 5 and one sigmoid output. You can reuse your NumPy forward and backward code from **Build a NumPy network that can change depth**.

## Tasks

1. **Implement three initializers.** Use zero weights, centered Gaussian weights with standard deviation 10, and He normal weights. Use zero biases for all three. Check the shapes and weight distributions each initializer produces.
2. **Run a controlled comparison.** Train all three with the same architecture, learning rate, and update budget. Plot the losses and record test accuracy and initial gradient magnitudes. Record if a run overflows or cannot continue, and keep it in the comparison.
3. **Explain one run.** Draw the decision boundaries and use hidden unit activations or gradients to explain one difference you saw.

## Done when

- The same trainer runs all three initializers, and your explanation connects an observed difference in training to a measurable difference at initialization.
