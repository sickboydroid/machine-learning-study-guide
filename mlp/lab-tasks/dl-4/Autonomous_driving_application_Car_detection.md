# Turn YOLO scores into road-scene detections

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Turn the detector's raw predictions into labeled boxes on the original road images.

## Setup

Use TensorFlow 2.19, `tf-keras` 2.19, NumPy, Pillow, and Matplotlib. Set `TF_USE_LEGACY_KERAS=1` before the first TensorFlow import in this session. Work from Deep Learning Specialization → Course 4 → Week 3 → `labs/W3A1` so you can import the bundled adapter.

| Item | Contract |
| --- | --- |
| SavedModel | `model_data/`, signature `serving_default` |
| Input | `input_1`, batched 608 × 608 RGB, float32 in [0, 1] |
| Raw output | `conv2d_22`, passed to `yolo_head` from `yad2k/models/keras_yolo.py` |
| Adapter data | Anchors in `model_data/yolo_anchors.txt` and labels in `model_data/coco_classes.txt` |
| Frames | `images/0001.jpg` through `images/0004.jpg` |

For a small test, use pixel corners in `(x_min, y_min, x_max, y_max)` order. Assign distinct scores to these four candidates.

| Candidate | Box | Class |
| --- | --- | --- |
| A | `(0, 0, 20, 20)` | 0 |
| B | `(0, 0, 20, 20)` | 1 |
| C | `(5, 5, 25, 25)` | 0 |
| D | `(40, 10, 50, 20)` | 1 |

![Four example candidate boxes, with A and B sharing the same corners](../figures/dl-yolo-candidates.png)

## Tasks

1. **Score the candidates.** Use the decoded objectness and class probabilities to return the most likely class and the probability that the box contains an object of that class. Keep scores at or above the chosen threshold. Test a score exactly on it.
2. **Remove duplicates.** Implement intersection over union, the share of the combined box area where two boxes overlap. Use it for class-aware non-maximum suppression with a configurable limit on detections. Test all four candidates at overlap thresholds of 0.25 and 0.5, checking both same-class and cross-class overlaps.
3. **Run the detector.** Connect the decoded predictions to your postprocessor and convert normalized boxes to original-image pixel coordinates. Draw the detections on several frames with two different threshold settings and compare what changes.

## Done when

- Your small test distinguishes same-class duplicates from overlaps across classes, and the final boxes align on original-sized frames.
