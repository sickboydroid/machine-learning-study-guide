# Improve a model that struggles on new data

Use validation error to improve a polynomial regressor and a neural classifier.

## Setup

Use NumPy, Matplotlib, scikit-learn, and TensorFlow.

- **Regression.** Make 18-point and 40-point datasets with evenly spaced inputs from 0 to 49. Multiply each squared input by an independent uniform draw from 0.65 to 1.35. Use seeds 2 and 5. Generate another 750 observations on this range for a training-size comparison.
- **Classification.** Generate 800 Gaussian-blob examples with standard deviation 0.4, seed 2, and centers (−1, 0), (1, 0), (0, 1), (0, −1), (−2, 1), and (−2, −1). Use integer labels and a fixed stratified train/validation/test split.

## Tasks

1. **Check your error measurements.** Implement half the mean squared error for regression and the fraction of wrong labels for classification. Test both on tiny examples. Fit a degree-10 polynomial on the 18-point dataset and compare training and test error.
2. **Compare three ways to improve a curve.** Split the 40 points 60/20/20 for training, validation, and test. Compare degrees 1, 3, 6, and 9, then try two ridge penalties on a degree-10 model. In the larger dataset, use three training sizes to see what more data does for a degree-16 model.
3. **Improve the classifier.** Compare a network with 120 and 40 ReLU units against one with a single 6-unit ReLU layer. Each has six output scores. Try L2 regularization on the larger model, choose a version by its validation error, and report its test error.

## Done when

- Your metric tests pass, and your figures or tables show which changes helped validation performance in each problem.
