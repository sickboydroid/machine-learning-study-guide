# Build a Transformer that reverses a sequence

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Build an encoder-decoder Transformer and test whether it predicts each output without seeing future tokens.

## Setup

Use TensorFlow and Keras. Generate 2,000 unique sequences of length 3–8 from 12 content tokens using a fixed seed. Keep 400 for testing. Reserve token ID 0 for padding and two separate IDs for start and end of the target. Each target is the same sequence in reverse.

## Tasks

1. **Build position and attention components.** Implement sinusoidal positional encoding, padding and causal masks, and scaled dot-product attention. Return the attention weights as well as the weighted values. Test a small batch with different source lengths to check which positions the masks exclude.
2. **Assemble and train the Transformer.** Build configurable encoder and decoder stacks with self-attention, cross-attention in the decoder, feed-forward layers, residual connections, layer normalization, and dropout. Train with the true target prefix at each step. Then generate the reversed sequence one token at a time and report how often every token matches.
3. **Check for information leaks.** In evaluation mode, run the two-input check in the diagram. Repeat with the same source and an extra padding token at its end, and compare the predictions for the original content.

   ![Two decoder inputs share a prefix but differ in the suffix. Compare the predictions over the shared positions](../figures/transformer-prefix-check.png)

## Done when

- You can show exact-match accuracy on unseen sequences and report the largest score difference in both invariance checks.

## Optional challenge

Without retraining, try 20 sequences of each length from 9 through 12. Make sure your positional encoding covers those lengths. Plot exact-match accuracy by length and show the first mistake you can explain from the generated sequence.
