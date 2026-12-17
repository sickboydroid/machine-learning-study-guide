# See how a classifier redraws the data

Train a four-class model and look at the same points before and after its hidden layer.

## Setup

Use NumPy, scikit-learn, TensorFlow, and Matplotlib. Generate 100 points with Gaussian centers at (−5, 2), (−2, −2), (1, 2), and (5, −2), standard deviation 1, and seed 30. Use integer labels and keep a stratified evaluation split.

![The two input features plotted for 100 examples, colored by their four class labels.](../figures/ml-four-blobs.png)

## Tasks

1. **Train the classifier.** Use two ReLU hidden units and four linear outputs with categorical loss configured for logits. Look at the class counts and check the model's held-out predictions.
2. **Draw the decision regions.** Color each position by the model's predicted class on a grid. Make one plot in the original input space and another in the two-dimensional hidden space, with labeled examples overlaid.
3. **Trace a prediction.** Use the trained weights and biases to reproduce the hidden values and output scores for a small batch. Check them against TensorFlow and explain how one point moves between the two plots.

## Done when

- Your two plots show the same examples in different coordinates, and your forward calculations agree with the model.
