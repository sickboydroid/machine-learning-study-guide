# Find structure in fewer dimensions

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Use principal component analysis (PCA) to see which patterns remain when you reduce the number of dimensions.

## Setup

Use NumPy, Pandas, scikit-learn, and Matplotlib. Load `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 2/labs/PCA and data visualization/toy_dataset.csv`. For the first task use (99, −1), (98, −1), (97, −2), (101, 1), (102, 1), and (103, 2).

![Scatterplot of the six given points on the two input axes.](../figures/ml-pca-input.png)

## Tasks

1. **Project six points.** Fit PCA with one and two components. Plot the original points and both reconstructions in the original coordinates. Report mean squared reconstruction error for each.
2. **Flatten a 3D dataset.** Draw 150 points uniformly from a unit disk with seed 24. Use the two coordinates as x and y, set z to x plus y, and add independent Gaussian noise with standard deviation 0.03 to each coordinate. Plot the original 3D data and its 2D PCA projection. Report the fraction of variance retained by the two components.
3. **Explore the wide dataset.** Plot ten distinct feature pairs from the CSV and count the unique pairs with absolute correlation above 0.5. Plot the two- and three-component PCA results and describe any structure visible in those plots.

## Done when

- Your figures show what a low-dimensional projection preserves and link that observation to a measured variance or reconstruction error.
