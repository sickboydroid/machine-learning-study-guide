# Improve a model that struggles on new data

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Use validation error to improve a polynomial regressor and a neural classifier.

## Setup

Use NumPy, Matplotlib, scikit-learn, and TensorFlow.

- **Regression.** Make 18-point and 40-point datasets with evenly spaced inputs from 0 to 49. Multiply each squared input by an independent uniform draw from 0.65 to 1.35. Use seeds 2 and 5. Repeat with 750 points and seed 7 for the training-size comparison.
- **Classification.** Generate 800 Gaussian-blob examples with standard deviation 0.4, seed 2, and centers (−1, 0), (1, 0), (0, 1), (0, −1), (−2, 1), and (−2, −1). Use integer labels and a fixed stratified train/validation/test split.

## Tasks

1. **Check your error measurements.** Implement half the mean squared error for regression and the fraction of wrong labels for classification. Test both on tiny examples. Use a fixed 12/6 train/test split of the 18 points, fit a degree-10 polynomial, and compare its training and test errors.
2. **Compare three ways to improve a curve.** Split the 40 points 60/20/20 for training, validation, and test. Compare degrees 1, 3, 6, and 9, then compare a degree-10 model at ridge strengths 0, 0.01, and 1. For the 750-point dataset, reserve 150 validation examples. Compare a degree-16 model trained on 50, 150, and 450 examples against those same 150 validation examples.
3. **Improve the classifier.** Compare a network with 120 and 40 ReLU units against one with a single 6-unit ReLU layer. Each has six logits and uses sparse categorical cross-entropy. Run the larger model with and without L2 regularization on its hidden layers, keeping the training budget the same. Use the fraction of wrong validation labels to choose your final classifier and report its test error.

## Done when

- Your metric tests pass, and your figures or tables show which changes helped validation performance in each problem.
