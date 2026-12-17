# Recognize ten handwritten digits

Train a model on pixel values and find out which digits it confuses on unseen images.

## Setup

Use NumPy, TensorFlow, Matplotlib, and scikit-learn. Load `X.npy` and `y.npy` from `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 2/Week 2 Programming Assignment/data/`. The data contains 5,000 flattened 20×20 images and one integer digit per row. Transpose each reshaped image for display. Use fixed, stratified training, validation, and test splits.

## Tasks

1. **Check the inputs and probabilities.** Display labeled examples of all ten digits. Write a NumPy softmax for a score vector and compare it with TensorFlow on ordinary, tied, and extreme scores.
2. **Train the network.** Use a 400-feature input, ReLU hidden layers with 25 and 15 units, and ten linear outputs. Train for up to 40 epochs with Adam at 0.001 and sparse categorical cross-entropy for logits. Inspect the parameter shapes and plot training and validation loss.
3. **Investigate mistakes.** On your held-out test set, make a confusion matrix and show examples of the most common mistake. For one image, show its logits, probabilities, and predicted class.

## Done when

- Your model runs from a fresh start, and your report shows predictions, accuracy, and the real images behind at least one mistake.
