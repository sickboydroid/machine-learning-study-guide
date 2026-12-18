# Turn class scores into probabilities

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Turn a model's four raw scores, called logits, into class probabilities. Check what happens when the model is confident and wrong.

## Setup

Use NumPy, Matplotlib, scikit-learn, and TensorFlow. Generate 2,000 labeled points with scikit-learn’s `make_blobs` and centers at (−5, 2), (−2, −2), (1, 2), and (5, −2), standard deviation 1, and seed 30. Hold back a stratified 20% for evaluation.

## Tasks

1. **Test softmax.** Implement it in NumPy and compare with TensorFlow on ordinary scores, ties, and extreme scores. For a four-score example, hold three scores fixed at 0 and vary the remaining one from −12 to 12. Plot all four probabilities.
2. **Compare two output formats.** Use two classifiers with ReLU hidden layers of 25 and 15 units. Start both with the same weights and use the same training settings. Train one with four raw scores and one with four softmax probabilities using a loss that accepts its output format. Compare the predictions on held-out points.
3. **Check the loss inputs.** On the same predictions, compare the cross-entropy from integer labels with the cross-entropy from one-hot labels. Include logits of (100, 0, −20, −100) with true class 3, and record whether the loss stays finite.

## Done when

- Your NumPy probabilities match TensorFlow to a stated tolerance and each vector sums to one. Your loss comparison records both label formats and what happened in the confidently wrong case.
