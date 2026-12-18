# See how a classifier redraws the data

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a four-class model and look at the same points before and after its hidden layer.

## Setup

Use NumPy, scikit-learn, TensorFlow, and Matplotlib. Use scikit-learn’s `make_blobs` to generate 100 points with centers at (−5, 2), (−2, −2), (1, 2), and (5, −2), standard deviation 1, and seed 30. Keep 20% for evaluation, with all four labels represented.

![The two input features plotted for 100 examples, colored by their four class labels.](../figures/ml-four-blobs.png)

## Tasks

1. **Train the classifier.** Use one hidden layer with two ReLU units, four linear outputs, and sparse categorical cross-entropy for logits. Report the training class counts and accuracy on the held-out points.
2. **Draw the decision regions.** Draw one grid over the original features and another over the two hidden activations. Score the original grid with the full model and the hidden grid with the output layer. Overlay the same labeled examples in both coordinates.
3. **Trace a prediction.** Use the trained weights and biases to reproduce the hidden values and output scores for a small batch. Check them against TensorFlow and explain how one point moves between the two plots.

## Done when

- Your two plots show the same examples in different coordinates, and your forward calculations agree with the model.
