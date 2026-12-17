# Build and gradient-check an RNN and an LSTM

Implement two recurrent architectures in NumPy. Use numerical evidence to verify that both can carry information forward and learning signals backward across a sequence.

## Setup

- Use NumPy for the implementations. Use a seeded random generator and float64 for gradient checks.
- Start with 3 features, 4 hidden units, 2 output classes, 2 examples, and 5 time steps. Build inputs of shape `(features, batch, time)`, nonzero initial states, and small random parameters. Repeat key tests with time and batch both equal to one.

## Tasks

### Vanilla recurrent network

- [ ] Implement a single cell. Accept a feature slice, the previous hidden state, and recurrent and output parameters. Return the new hidden state, one class-probability vector per example, and the data required for backward propagation.
- [ ] Implement a full-sequence forward pass sharing the cell's parameters across time. Return the hidden states and class probabilities at every step and preserve the caches in time order.
- [ ] Implement backward propagation through a cell and through the full sequence. Accept upstream hidden-state gradients and return gradients for every input slice, the initial hidden state, and the shared recurrent parameters and bias.

### Long short-term memory

- [ ] Implement one LSTM cell with forget, input, and output gates, a cell-state candidate, and a class prediction. Accept the previous hidden and cell states separately and return the updated states, probabilities, and backward cache.
- [ ] Implement the full-sequence pass with a zero initial cell state by default and support an explicit initial cell state. Return separate hidden-state, cell-state, and prediction sequences.
- [ ] Implement cell and sequence backward passes. Return gradients for the initial states, all input slices, and every gate's shared weights and biases. The cell interface must accept upstream gradients for both state paths.

### Test memory and gradients

- [ ] Confirm probabilities sum to one per time step and example. Verify that a batched run agrees with running its examples separately, and that changing a late input cannot change an earlier prediction.
- [ ] Use a fixed scalar objective over hidden states for numerical gradient checks. For the LSTM, also check a scalar objective on the cell state independently. Compare analytical and numerical gradients for inputs, initial states, and at least one weight and bias from every gate.
- [ ] Design a long-sequence probe with an early perturbation and otherwise identical inputs. Compare how much a late state and its gradient change in each architecture. Report the states, settings, and measurements behind your interpretation.

## Done when

- [ ] Both architectures pass the batched, single-step, and future-input tests.
- [ ] Recurrent and LSTM gradients agree with finite differences to a stated tolerance on a reproducible fixture.
- [ ] You can trace which state carries a delayed signal and support your explanation with the probe.
