# Verify a face and search a small gallery

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Use the course portraits to compare verifying a claimed identity with finding the nearest identity in a gallery.

## Setup

Use TensorFlow 2, NumPy, and Pillow. Find the assets under Deep Learning Specialization → Course 4 → Week 4 → `labs/W4A1`. Load `keras-facenet-tf23/` with `tf.saved_model.load` and use its `serving_default` signature. The input `input_1` takes a float32 batch of 160 × 160 RGB images in [0, 1]. The output `Bottleneck_BatchNorm` has 128 features per face.

Start with these labeled pairs. Use the named portraits for the gallery and the corresponding camera photos as probes.

| Identity | Gallery image | Probe image |
| --- | --- | --- |
| Younes | `images/younes.jpg` | `images/camera_0.jpg` |
| Bertrand | `images/bertrand.jpg` | `images/camera_1.jpg` |
| Benoit | `images/benoit.jpg` | `images/camera_2.jpg` |

## Tasks

1. **Compare faces as vectors.** Extract unit-length embeddings for the gallery and probes. Compare distances in pixel space and embedding space for different photos of the same person and photos of different people.
2. **Implement triplet loss.** Use a batch of anchor, positive, and negative embeddings, squared Euclidean distances, and a margin of 0.2. An anchor and a positive come from the same person. A negative comes from a different person. Test a batch with both satisfied and violated margins.
3. **Verify and identify.** Implement a distance-threshold check for one claimed identity and a gallery search that can return unknown. Compare both operations at threshold 0.7 and at one other threshold. Remove Benoit from the gallery for a second run and use his camera photo as an unknown probe.

## Done when

- You have a passing triplet-loss test and a table that separates verification of a claim from the result of searching the gallery.
