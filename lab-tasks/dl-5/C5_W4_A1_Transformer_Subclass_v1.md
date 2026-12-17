# Build a Transformer that reverses a sequence

Build an encoder-decoder Transformer and test whether it predicts each output without seeing future tokens.

## Setup

Use TensorFlow and Keras. Generate 2,000 unique sequences of length 3–8 from 12 content tokens using a fixed seed. Keep 400 for testing. The target is the input in reverse order, with start and end markers. Reserve token ID 0 for padding.

## Tasks

1. **Build position and attention components.** Implement sinusoidal positional encoding, padding and causal masks, and scaled dot-product attention. On a tiny example, check the attention weights assigned to masked positions.
2. **Assemble and train the Transformer.** Build configurable encoder and decoder stacks with multi-head attention, feed-forward layers, residual connections, layer normalization, and dropout. Include decoder self-attention and cross-attention. Train on the reversal task and measure exact sequence accuracy.
3. **Check for information leaks.** Change later decoder inputs while keeping an identical prefix, and separately add extra source padding. In evaluation mode, check that the predictions that should stay the same actually do.

## Done when

- The model reverses unseen sequences and passes both the future-token and padding checks.

## Optional challenge

Without retraining, try 20 sequences of each length from 9 through 12. Make sure your positional encoding covers those lengths. Plot exact-match accuracy by length and show the first mistake you can explain from the generated sequence.
