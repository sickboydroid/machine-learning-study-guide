# Verify a claimed identity and find a gallery match

Build an offline verification and identification demo on the supplied course portraits. Evaluate what happens when the nearest face still lies too far away to accept.

## Setup

Use TensorFlow 2, NumPy, Pillow, and Matplotlib. Find the assets under Deep Learning Specialization → Course 4 → Week 4 → `labs/W4A1`. Load the SavedModel directory `keras-facenet-tf23/` through its `serving_default` signature. The input named `input_1` accepts float32 batches of 160 × 160 RGB images scaled to [0, 1]. The `Bottleneck_BatchNorm` output contains 128 features per face. Use named portraits in `images/` for enrollment and the distinct `camera_0.jpg` through `camera_5.jpg` photos for probes.

## Tasks

### Compare representations and build the embedding objective

- [ ] Normalize the model's output embeddings to unit length. Compare distances in pixel space and embedding space for a repeated face, two photos of one person, and two different people. Record how the choice of representation affects the example rankings.
- [ ] Implement triplet loss for batches of anchor, positive, and negative embeddings. Use squared Euclidean distances, a margin of 0.2, and a scalar sum over the batch. Create tests for a margin-satisfying triplet, a margin violation, and a batch mixing both. Check that differentiating the loss produces finite gradients on the active example.

### Separate verification from identification

- [ ] Create a gallery mapping enrolled identities to embeddings. Implement verification for a claimed identity, returning a distance and accept/reject decision. Define the behavior for unknown claimed identities and ties at the threshold.
- [ ] Implement identification across the entire gallery. Return the nearest identity and distance, with an explicit unknown decision if no candidate is near enough. Check exact matches, mismatched claims, an empty gallery, and a gallery with equally close entries.
- [ ] Make a probe table pairing each test image with its true identity when known. Create unknown probes by holding a person entirely out of enrollment. Compare the course threshold of 0.7 with at least two alternatives and report how false accepts and false rejects change. Separate the scores for one claimed identity from the result of a gallery-wide search.

## Done when

- [ ] The loss has independent tests, both gallery operations handle unknowns, and your probe table shows which decisions change when you move the threshold.
