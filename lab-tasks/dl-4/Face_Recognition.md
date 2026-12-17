# Verify a face and search a small gallery

Use the course portraits to compare verifying a claimed identity with finding the nearest identity in a gallery.

## Setup

Use TensorFlow 2, NumPy, and Pillow. Find the assets under Deep Learning Specialization → Course 4 → Week 4 → `labs/W4A1`. The `keras-facenet-tf23/` SavedModel's `serving_default` signature accepts `input_1`, a float32 batch of 160 × 160 RGB images scaled to [0, 1]. Its `Bottleneck_BatchNorm` output has 128 features per face. Use named photos in `images/` for the gallery and `camera_0.jpg` through `camera_5.jpg` as probes.

## Tasks

1. **Compare faces as vectors.** Extract unit-length embeddings for the gallery and probes. Compare distances in pixel space and embedding space for different photos of the same person and photos of different people.
2. **Implement triplet loss.** Use a batch of anchor, positive, and negative embeddings, squared Euclidean distances, and a margin of 0.2. Test a batch where some examples contribute to the loss and others do not.
3. **Verify and identify.** Implement a distance-threshold check for one claimed identity and a gallery search that can return unknown. Compare both operations at threshold 0.7 and at one other threshold, using an unenrolled person for an unknown probe.

## Done when

- Your tests show where triplet loss applies and your probe results show a decision that changes with the threshold.
