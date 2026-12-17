# Build an RNN and an LSTM from scratch

Use NumPy to build two networks that read a sequence one step at a time and check that both compute correct gradients.

## Setup

Use seeded float64 arrays with 3 input features, 4 hidden units, 2 output classes, 2 examples, and 5 time steps. Keep inputs in feature, batch, time order.

![Input and output arrays with one time slice highlighted](../figures/rnn-sequence-shapes.png)

## Tasks

1. **Build the RNN.** Implement one cell and a full-sequence pass with shared weights. Return the hidden states and class probabilities at every step. Check that processing both examples together matches processing them separately.
2. **Build the LSTM.** Implement one cell and the full-sequence pass. Return the hidden states, cell states, and predictions, with support for an explicit initial cell state. Check that changing a later input leaves earlier outputs unchanged.
3. **Add backpropagation.** Implement the backward pass for each cell and each full network. Return gradients for the inputs, initial states, and recurrent parameters. Check these with finite differences on a small example and include all LSTM gates.

## Done when

- Both networks return valid predictions at every step and their checked gradients agree with finite differences.
