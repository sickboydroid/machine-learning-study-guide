# Build a Transformer and prove it cannot see future tokens

Implement an encoder-decoder Transformer with independent checks for position, padding, attention, and causality. Put the complete model to work on a sequence that must change order.

## Setup

- Use TensorFlow and Keras. Create batches of integer sequences with `0` reserved for padding and separate IDs for start and end tokens. Use seeded, small random tensors for unit tests.
- For the end-to-end test, generate 2,000 unique sequences of lengths 3–8 over 12 content tokens and reserve 400 sequences for evaluation. The training target is the source sequence reversed with the boundary tokens included. Use a small model, such as two encoder and two decoder blocks, a width of 32, four attention heads, and a feed-forward width of 64.

## Tasks

### Position and masks

- [ ] Implement sinusoidal angles for a grid of positions and embedding channels, then generate positional encodings. Check output dimensions, determinism, distinct positions, and compatibility with a batch of embeddings. Plot the channel patterns as the position changes.
- [ ] Implement a padding mask and a causal mask. Use a short batch with unequal lengths to print and inspect exactly which query–key pairs can interact. Test their combined behavior for a teacher-forced decoder input.

### Attention

- [ ] Implement scaled dot-product attention independently of Keras's multi-head layer. Accept distinct query and key lengths and return both the weighted values and the attention matrix. Test row normalization, masking, value/output dimensions, and a query with exactly one permitted key.
- [ ] Verify the single-head implementation with a reference calculation on a tiny fixture. Decide what should happen on a fully masked row and cover that case with a test.

### Encoder and decoder

- [ ] Implement a Keras encoder layer with multi-head self-attention, a position-wise feed-forward block, residual connections, layer normalization, and dropout. Stack configurable layers and incorporate token embeddings and sinusoidal position information. Honor the source padding mask throughout.
- [ ] Implement a decoder layer with causal self-attention and encoder–decoder attention. Include the feed-forward sublayer, residual connections, normalization, and dropout. Stack the decoder layers and return attention maps for both sublayers at every layer.
- [ ] Assemble the encoder, decoder, and target vocabulary projection in a subclassed model. Check shape and value contracts for batches where source and target lengths differ. Run a forward pass and a parameter-update step with one example and with a padded batch.

### Train and challenge it

- [ ] Train with teacher forcing and measure held-out accuracy while ignoring padded labels. Decode reversals autoregressively from the start token. Compare token-level accuracy with exact sequence accuracy, and show decoded successes and failures.
- [ ] Change later decoder tokens while keeping the prefix fixed. Show that earlier predictions remain equal in evaluation mode. Separately append extra source padding and verify that it cannot affect unpadded target predictions.
- [ ] Remove the causal mask in a separate run or inference probe and compare prefix behavior. Inspect self-attention and cross-attention maps for a successful reversal and annotate the input positions the decoder attends to.

## Done when

- [ ] All component checks run independently and causality and padding invariance pass for the complete model.
- [ ] You have end-to-end metrics, a readable reversal example, and an attention map you can explain.
