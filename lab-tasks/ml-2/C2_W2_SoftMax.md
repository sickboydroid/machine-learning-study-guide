# Turn class scores into probabilities

Turn a model's four raw scores, called logits, into class probabilities. Check what happens when the model is confident and wrong.

## Setup

Use NumPy, Matplotlib, scikit-learn, and TensorFlow. Generate 2,000 points with Gaussian centers at (−5, 2), (−2, −2), (1, 2), and (5, −2), standard deviation 1, and seed 30. Hold back a stratified 20% for evaluation.

## Tasks

1. **Test softmax.** Implement it in NumPy and compare with TensorFlow on ordinary scores, ties, and extreme scores. Plot what happens to all four probabilities as one score varies from −12 to 12.
2. **Compare two output formats.** Use two classifiers with ReLU hidden layers of 25 and 15 units. Start both with the same weights. Train one with four raw scores and one with four softmax probabilities using a loss that accepts its output format. Compare the predictions on held-out points.
3. **Check the loss inputs.** Compare a categorical loss using integer labels with its one-hot counterpart on the same examples. Include a confidently wrong prediction and record whether both calculations stay finite.

## Done when

- Your NumPy output agrees with the reference, and you can take a model output from scores to probabilities to a class prediction.
