# Race three optimizers on a two-moon classifier

Find out which optimizer learns a useful boundary in the fewest updates.

## Setup

Use NumPy, Matplotlib, and scikit-learn's `make_moons` with 300 examples, noise 0.2, and seed 3. Make a stratified train/validation split with a recorded seed. Use a `[2, 5, 2, 1]` classifier with ReLU hidden layers, a sigmoid output, and the same initial parameters for all runs.

![The two classes before fitting a classifier](../figures/dl-optimization-moons.png)

## Tasks

1. **Build the mini-batch updates.** Write minibatch shuffling, gradient descent, momentum, and bias-corrected Adam. Use a small example to check that the final partial batch and the optimizer's running state are correct.
2. **Race the three optimizers.** Keep batch order and the number of updates the same. Plot validation accuracy against update count.
3. **Try learning-rate decay.** Implement inverse-time decay once per epoch and at fixed intervals. Check when each schedule changes the rate, then choose one schedule and rerun just one optimizer to see what changes.

## Done when

- Your update checks pass, and one plot shows how quickly each optimizer learned under the same budget.
