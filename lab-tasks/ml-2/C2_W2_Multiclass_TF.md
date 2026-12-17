# Trace a four-class decision map through two layers

Train a small classifier and explain how its first layer changes the geometry seen by its output layer.

## Setup

Use NumPy, scikit-learn, TensorFlow, and Matplotlib. Draw 100 two-dimensional samples from Gaussian blobs centered at (−5, 2), (−2, −2), (1, 2), and (5, −2), with standard deviation 1 and seed 30. Use integer labels 0–3 and hold back a stratified subset of points for evaluation.

## Tasks

### Draw the classifier's regions

- [ ] Plot the labeled examples and cluster centers. Record the input shape, label shape, and class counts.
- [ ] Train a model with two ReLU hidden units and four linear output units, using a sparse categorical loss that consumes logits. Fit it with Adam and report your training settings.
- [ ] Assign each point on a dense two-dimensional grid a predicted class. Plot the resulting decision regions with the observed examples overlaid. Mark and inspect any evaluation errors.

### Inspect the learned features

- [ ] Extract both layers' weights and biases. For each hidden neuron, plot its preactivation zero line and show how values vary on either side after activation.
- [ ] Plot the same labeled data in the two-coordinate hidden representation. Plot the output-layer decision regions in this transformed space and compare them with the original input-space regions.
- [ ] Independently reproduce the predictions for a batch using the learned parameters. Compare hidden vectors, output logits, and winning classes against the TensorFlow model.
- [ ] Train a second run with a linear hidden layer under the same data split. Compare the shape of the input-space regions and the kinds of errors that remain.

## Done when

- [ ] Your figures show the original data, the first layer's response, and the decisions in both coordinate spaces.
- [ ] The independent forward pass agrees with the model within a stated tolerance, and your write-up explains a prediction using the two learned hidden coordinates.
