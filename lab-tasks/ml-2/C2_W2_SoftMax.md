# Audit a multiclass model's confidence

Build softmax from scratch, then compare two ways to train and interpret the same four-class TensorFlow classifier.

## Setup

Use NumPy, Matplotlib, scikit-learn, and TensorFlow. Generate 2,000 two-dimensional examples with four Gaussian centers at (−5, 2), (−2, −2), (1, 2), and (5, −2), standard deviation 1, and random seed 30. Set aside a fixed stratified 20% evaluation split.

## Tasks

### Turn scores into a distribution

- [ ] Write a NumPy softmax for a single vector and extend it to a batch of row-wise logits. Compare its results with TensorFlow on ordinary inputs and very large positive and negative logits.
- [ ] Pick one element of a four-class score vector and vary it from −12 to 12. Plot how all four class probabilities and the loss for each possible true class change.
- [ ] Check equal scores, a clear winning class, and a common shift applied to all scores. Record the numerical properties your implementation satisfies.

### Compare training interfaces

- [ ] Train two dense classifiers with hidden widths 25 and 15, ReLU hidden activations, four outputs, and the same initial parameters, minibatches, and optimizer settings. One training interface should use probabilities and the other logits. Use the appropriate categorical cross-entropy setting for each.
- [ ] Use integer labels to train. On the same frozen batch, compare cross-entropy computed from integer labels and from their one-hot forms, with equivalent loss interfaces.
- [ ] Compare evaluation loss, classification accuracy, logit ranges and probability ranges. Trace five predictions from raw outputs to selected classes and check whether the predicted class changes after converting scores to probabilities.
- [ ] Test both loss interfaces on extreme scores for a correctly classified and a confidently misclassified example. Record finiteness and explain any numerical differences you observe.

## Done when

- [ ] Your NumPy probabilities are finite, agree with the reference to a stated tolerance, and sum to one per example.
- [ ] Your comparison explains which objects are scores, which are probabilities, which labels each loss expects, and what you would expose to a downstream caller.
