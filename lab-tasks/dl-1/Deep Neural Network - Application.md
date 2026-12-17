# Test whether depth helps a cat detector

Use the deep network you built to compare two architectures on the same photographs and inspect the kinds of mistakes they make.

## Setup

Use NumPy, Matplotlib, h5py, Pillow, and your own NumPy network from **Build a NumPy network that can change depth**. Find the files under Deep Learning Specialization → Course 1 → Week 4 → `labs/W4A2`.

| File | Arrays |
| --- | --- |
| `datasets/train_catvnoncat.h5` | `train_set_x`, `train_set_y` |
| `datasets/test_catvnoncat.h5` | `test_set_x`, `test_set_y`, `list_classes` |

## Tasks

### Build two trainable classifiers

- [ ] Inspect labeled examples. Prepare 64 × 64 RGB inputs as 12,288 normalized features in columns and a matching row of labels. Confirm that the training and test inputs follow the same representation.
- [ ] Write a training entry point for a two-layer classifier with hidden width 7 and one sigmoid output. Expose iteration count and learning rate. Return trained parameters and a loss history.
- [ ] Write a second training entry point for arbitrary depth and use it with hidden widths 20, 7, and 5. Give both models ReLU hidden activations and a sigmoid output. Check that your two entry points agree where their architectures and initial parameters coincide.

### Compare results and investigate errors

- [ ] Fit both models with a documented common optimization budget, and plot their loss histories on the same scale. If you try more than one setting, save a validation set from training and choose settings before opening the test labels for evaluation.
- [ ] Report train and test accuracy, model size, and elapsed training time for each. Display images the models both miss and images where they disagree. Use the errors to decide whether depth was worth its cost in this run.
- [ ] Test both on at least one own photo, using exactly the input geometry and value range expected by training. Record where the outcome agrees or conflicts with your observations on the test set.

## Done when

- [ ] Your comparison can be reproduced from the raw HDF5 files and includes both architectures, labeled loss curves, side-by-side errors, and your decision supported with measurements.
