# Turn YOLO scores into road-scene detections

Start with a dense grid of noisy candidates and return a short, ranked list of labeled boxes that can be drawn at the correct positions on the original image.

## Setup

Use TensorFlow 2, NumPy, Pillow, and Matplotlib. In Deep Learning Specialization → Course 4 → Week 3 → `labs/W3A1`, use `model_data/` (the SavedModel), `model_data/yolo_anchors.txt`, `model_data/coco_classes.txt`, and sample frames `images/0001.jpg` through `images/0004.jpg`. The SavedModel's `serving_default` signature accepts float32 RGB batches under `input_1`, sized 608 × 608 and scaled to [0, 1]. Its `conv2d_22` output is a 19 × 19 grid with five anchors and 85 values per anchor. The supplied YOLO head adapter in `yad2k/models/keras_yolo.py` defines the raw output format and produces normalized centers and sizes, objectness, and 80 class probabilities.

Run the supplied `yolo_head` adapter from that exercise folder using legacy Keras. In the TensorFlow 2.19 environment, use `tf-keras` 2.19 and set `TF_USE_LEGACY_KERAS=1` before the TensorFlow import. The adapter is only for decoding the pretrained model output. Write the filtering and evaluation steps yourself.

For an independent unit test, create boxes in pixel corner format `(x_min, y_min, x_max, y_max)`. Use the identical rectangles `(0, 0, 20, 20)` twice, the partly overlapping rectangle `(5, 5, 25, 25)`, and the distant rectangle `(40, 10, 50, 20)`. Assign two class labels across the four candidates and give each a distinct confidence and class score.

## Tasks

### Decide what survives

- [ ] Write a function that selects one class and score per candidate from its objectness and class probabilities, then retains candidates meeting the score threshold. Return aligned vectors of scores and class IDs, plus an array of corners. Test values below, equal to, and above the threshold.
- [ ] Implement intersection over union for two rectangles. Test identical, partially overlapping, disjoint, edge-touching, and degenerate boxes. Specify your zero-area policy.
- [ ] Implement class-aware non-maximum suppression. Check that overlapping detections of the same class can suppress each other and that detections of different classes remain independent. Return the surviving detections in global score order, with a configurable maximum count. Test empty inputs and a tie in scores.

### Run the real detector

- [ ] Integrate the model output and its head decoding with your postprocessor. Convert between normalized center/size and pixel corner coordinates and return boxes in a declared order. Check a non-square synthetic image, including a box extending beyond an edge.
- [ ] Run inference on at least three course images and draw labeled detections at original image size. Compare two confidence thresholds and two overlap thresholds. Give an example where your settings trade duplicate boxes against missing an object.

## Done when

- [ ] Your pipeline passes the synthetic edge cases, produces correctly placed boxes on real frames, and has a compact comparison of the four settings with visual evidence.
