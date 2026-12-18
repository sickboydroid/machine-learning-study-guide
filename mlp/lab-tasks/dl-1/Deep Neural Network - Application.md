# Test whether depth helps a cat detector

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a shallow and a deeper NumPy network on the same photographs and decide if the deeper model is worth using.

## Setup

Use NumPy, h5py, Matplotlib, and your implementation from **Build a NumPy network that can change depth**. In Deep Learning Specialization → Course 1 → Week 4 → `labs/W4A2/datasets`, read `train_catvnoncat.h5` (`train_set_x`, `train_set_y`) and `test_catvnoncat.h5` (`test_set_x`, `test_set_y`, `list_classes`).

## Tasks

1. **Build both classifiers.** Use one scaled 12,288-feature column per 64 × 64 RGB photo. Create a trainer for one hidden layer of width 7 and one trainer for arbitrary depth, which you will run with hidden widths 20, 7, and 5. Use ReLU hidden layers and one sigmoid output, and check both trainers give the same first update on the same architecture and parameters.
2. **Train under the same budget.** Fit both models on one validation split taken from the training file. Set the same update budget for both models and plot their loss histories together. For a quick run, start with a few hundred updates per model and keep the budget equal if you extend it.
3. **Compare the predictions.** Measure test accuracy and parameter count. Show test photos on which the models disagree, if any, and compare predictions on one new photo. Use the same resizing and scaling for that photo.

## Done when

- Your results show whether the deeper model improved held-out predictions and what the change cost in parameters.
