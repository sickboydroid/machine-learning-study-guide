# Recognize ten handwritten digits

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a model on pixel values and find out which digits it confuses on unseen images.

## Setup

Use NumPy, TensorFlow, Matplotlib, and scikit-learn. Load `X.npy` and `y.npy` from `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 2/Week 2 Programming Assignment/data/`. The data contains 5,000 flattened images and one integer digit per row. Reshape each image to 20×20 and transpose it for display. Use a fixed 60/20/20 train/validation/test split that keeps a similar mix of digits in each set.

![Network layout from a 20-by-20 digit image to 400 flattened inputs, a 25-unit ReLU layer, a 15-unit ReLU layer, and ten logits for digits 0 through 9.](../figures/ml-digit-model.png)

## Tasks

1. **Check the inputs and probabilities.** Display labeled examples of all ten digits. Write a NumPy softmax for a score vector and compare it with TensorFlow on ordinary, tied, and extreme scores.
2. **Train the network.** Build the network in the diagram and check the learned parameter shapes. Train for up to 40 epochs with Adam at 0.001 and sparse categorical cross-entropy for logits. Plot training and validation loss together.
3. **Investigate mistakes.** After training, measure test accuracy and make a confusion matrix. Show an example of the most frequent wrong prediction, if there is one. For one test image, record the logits, probabilities, and predicted digit.

## Done when

- Your test report includes accuracy, a confusion matrix, and one image with its actual digit, predicted digit, and probability vector.
