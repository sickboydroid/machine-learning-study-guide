# Find structure that pairwise plots miss

Use PCA to understand the geometry of projection, then try it on a wide dataset where visual inspection of all feature pairs is impractical.

## Setup

Use NumPy, Pandas, scikit-learn, and a plotting library. The wide dataset is `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 2/labs/PCA and data visualization/toy_dataset.csv`. For the first experiment, use the six points (99, −1), (98, −1), (97, −2), (101, 1), (102, 1), and (103, 2).

## Tasks

### Explore what the projection preserves

- [ ] Plot the six points with equal axis scaling. Fit PCA with two components and display the scores and principal directions. Repeat with one component and plot the transformed observations in one dimension.
- [ ] Reconstruct the points from each representation and compare the errors. Mark original and reconstructed locations in the original coordinates and explain the discarded variation.
- [ ] Rotate a unit direction through at least 180 degrees and measure how much sample variance remains after projection. Compare the maximizing direction with the first principal component, taking into account that the directions' signs can differ.
- [ ] Draw 150 points uniformly inside a two-dimensional unit disk using seed 24. Place those points in a tilted plane in three dimensions and add independent zero-mean Gaussian noise with standard deviation 0.03 to each coordinate. Compare original 3D and PCA 2D views, and report explained variance and reconstruction error.

### Search the wide data for structure

- [ ] Sample 100 distinct feature pairs reproducibly and visualize them in a paginated grid. Calculate pairwise correlations and summarize unique off-diagonal pairs with absolute correlation above 0.5.
- [ ] Fit two-component and three-component PCA to the numerical data and visualize both projected datasets. Compare visible structure and record the explained variance ratios. Repeat after feature standardization and compare the plots.
- [ ] Decide whether a pattern visible in the projection is evidence of a robust cluster. Test the claim across more than one preprocessing choice or subsample and describe one limitation of the visualization.

## Done when

- [ ] Your synthetic examples connect principal directions, retained variance, and reconstruction error.
- [ ] Your wide-data report documents how the view changes between pairwise plots and PCA, with figures and numerical evidence.
