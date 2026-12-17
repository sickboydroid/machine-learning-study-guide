# Race three optimizers on a two-moon classifier

Build mini-batch gradient descent, momentum, and Adam. Find out which one gets to a useful decision boundary quickly and which keeps improving after a learning-rate change.

## Setup

Use NumPy, Matplotlib, and scikit-learn's `make_moons` with 300 examples, noise 0.2, and seed 3. Use a stratified train/validation split with a recorded seed. Use a network of widths `[2, 5, 2, 1]` with ReLU in the hidden layers and sigmoid at the output. Keep your forward/backward implementation and initial parameters common across runs.

## Tasks

### Build the updates

- [ ] Implement vanilla gradient-descent updates for all weights and biases. Build a mini-batch function that shuffles feature columns and labels together under a supplied seed, emits the final partial batch, and consumes every example exactly once per epoch. Test with indexed examples and a batch size that leaves a remainder.
- [ ] Implement state initialization and updates for momentum. Track one velocity per weight or bias. Verify behavior over several steps on a fixed gradient sequence and check the zero-momentum limit.
- [ ] Implement state initialization and updates for Adam. Track first and second moments per parameter, include the time step and bias corrections, and check updates against an independent small calculation for a changing gradient. Test zero gradients and the first optimizer step.

### Compare update rules and schedules

- [ ] Run all three update rules on the same mini-batch order under a fixed learning rate. Record loss and validation accuracy against update count, plus the elapsed time and resulting decision boundary. Compare with a full-batch gradient descent run under a budget you explicitly define.
- [ ] Implement inverse-time learning-rate decay with two schedules, one recalculated every epoch and one holding the rate constant between scheduled intervals. For the interval case, test rates immediately before, on, and after a boundary.
- [ ] Rerun each optimizer with decay and include both schedule traces in your report. Compare one fixed-rate and one decayed run per optimizer, then tune the learning rate for the strongest two under equal search budgets.

## Done when

- [ ] Your independent tests cover data alignment, state and time-step handling, and scheduling boundaries. Your experiment identifies which optimizer you would choose under a short budget and which you would choose for the eventual validation result.
