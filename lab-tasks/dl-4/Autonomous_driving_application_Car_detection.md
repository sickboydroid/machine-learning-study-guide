# Turn YOLO scores into road-scene detections

Turn the detector's raw predictions into labeled boxes on the original road images.

## Setup

Use TensorFlow 2, NumPy, Pillow, and Matplotlib. In Deep Learning Specialization → Course 4 → Week 3 → `labs/W3A1`, use the SavedModel in `model_data/`, `model_data/yolo_anchors.txt`, `model_data/coco_classes.txt`, and `images/0001.jpg` through `images/0004.jpg`. Its `serving_default` signature takes `input_1` as a batch of float32 608 × 608 RGB images scaled to [0, 1]. Decode the `conv2d_22` output with the supplied `yolo_head` adapter in `yad2k/models/keras_yolo.py`. With TensorFlow 2.19 and `tf-keras` 2.19, set `TF_USE_LEGACY_KERAS=1` before importing TensorFlow to use that adapter.

For a small test, use pixel corners in `(x_min, y_min, x_max, y_max)` order. Assign distinct scores to these four candidates.

| Candidate | Box | Class |
| --- | --- | --- |
| A | `(0, 0, 20, 20)` | 0 |
| B | `(0, 0, 20, 20)` | 1 |
| C | `(5, 5, 25, 25)` | 0 |
| D | `(40, 10, 50, 20)` | 1 |

![Four example candidate boxes, with A and B sharing the same corners](../figures/dl-yolo-candidates.png)

## Tasks

1. **Score the candidates.** Return one class and score for each candidate from the supplied objectness and class probabilities. Filter by a score threshold and test a score exactly on it.
2. **Remove duplicates.** Implement intersection over union and class-aware non-maximum suppression with a configurable limit on the number of boxes. Test all four candidates, checking both same-class and cross-class overlaps.
3. **Run the detector.** Connect the decoded predictions to your postprocessor and convert normalized boxes to original-image pixel coordinates. Draw the detections on several frames with two different threshold settings and compare what changes.

## Done when

- Your small test distinguishes same-class duplicates from overlaps across classes, and the final boxes align on original-sized frames.
