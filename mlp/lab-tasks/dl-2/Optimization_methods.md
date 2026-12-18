# Race three optimizers on a two-moon classifier

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Find out which optimizer learns a useful boundary in the fewest updates.

## Setup

Use NumPy, Matplotlib, and scikit-learn's `make_moons` with 300 examples, noise 0.2, and seed 3. Make a stratified 80/20 train/validation split using seed 3. Use a `[2, 5, 2, 1]` classifier with ReLU hidden layers, a sigmoid output, and the same initial parameters for all runs.

![The two classes before fitting a classifier](../figures/dl-optimization-moons.png)

## Tasks

1. **Build the mini-batch updates.** Write minibatch shuffling, gradient descent, momentum, and bias-corrected Adam. For the shuffler, start with 10 indexed examples and a batch size of 4. Verify that every example remains paired with its label and appears once per epoch. Check momentum and Adam state on a short sequence of known gradients.
2. **Race the three optimizers.** Keep the order, batch size, and update count the same. Plot validation accuracy against update count and record the first update at which each run reaches a target you chose in advance. Mark runs that never reach it.
3. **Try learning-rate decay.** Implement inverse-time decay once per epoch and at fixed intervals. Check when each schedule changes the rate, then choose one schedule and rerun just one optimizer to see what changes.

## Done when

- Your update checks pass, and one plot shows how quickly each optimizer learned under the same budget.
