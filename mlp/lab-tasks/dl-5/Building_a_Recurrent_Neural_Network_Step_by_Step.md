# Build an RNN and an LSTM from scratch

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Use NumPy to build two networks that read a sequence one step at a time and check that both compute correct gradients.

## Setup

Use NumPy and seeded float64 arrays with time last. Start with the input and output dimensions in the diagram and use 4 hidden units. Prepare a nonzero initial hidden state for each example.

![Five time steps with three input features and two output classes for each of two examples](../figures/rnn-sequence-shapes.png)

## Tasks

1. **Build the RNN.** Start with a single cell that accepts one input slice and the previous hidden state. Return the new state and class probabilities, then reuse the same cell weights across all five steps. Check that batching the two examples gives the same result as processing them separately.
2. **Build the LSTM.** Implement the cell and full-sequence pass with explicit initial hidden and cell states. Return both states and the class probabilities at every step. Change just the final input and check that earlier predictions stay the same.
3. **Add backpropagation.** Implement each cell's backward pass, then extend it across the full sequence. Return gradients for inputs, initial states, and recurrent weights and biases. Choose a scalar test objective on the states and check representative gradients with finite differences, including a weight from each LSTM gate.

## Done when

- Both networks return class probabilities that sum to one at each step. Record the tolerance and largest error from your gradient check.
