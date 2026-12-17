# Find clusters and compress a photograph

Write K-means from scratch and use it to replace a photograph's pixel colors with a compact palette.

## Setup

Use NumPy and a plotting or image library. In `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 1/Week 1 Programming Assignment/k-means/`, load `data/ex7_X.npy` and `bird_small.png`. Use the NPY array as two-dimensional observations and the PNG as three-channel RGB data. Record the loaded shapes and pixel value range.

## Tasks

### Verify the clustering operations

- [ ] Write a routine that takes an observations matrix and a centroid matrix and returns one nearest centroid index per observation using Euclidean distance. Define how ties are handled and test with a small hand-built fixture.
- [ ] Write a routine that takes observations, cluster indices, and a cluster count and returns the centers of the assigned observations. Specify and test how your program handles a cluster with no members.
- [ ] Run K-means on the two-dimensional data with initial centroids (3, 3), (6, 2), and (8, 5). Track the objective as total squared distance to the assigned centroids. Plot the labeled observations and the centroid paths, including the original and final positions.
- [ ] Repeat from at least five random initializations drawn from distinct observation indices. Compare converged objective and assignments. Check that returned labels match the final centroids, including when the iteration cap is reached.

### Build the image palette

- [ ] Cluster RGB pixels into palettes of 4, 16, and 32 colors. Reconstruct images with the original dimensions and compare them on a shared display with the original.
- [ ] For each palette, report reconstruction error and the theoretical packed size including palette storage. Use 8 bits for each RGB channel and a fixed-width integer index per pixel. Explain the difference between this calculation and a saved PNG file size.
- [ ] Pick a palette under an explicit storage budget and identify two visual differences it introduces.

## Done when

- [ ] Your independent implementation passes the assignment and update fixtures and produces a reproducible objective trace.
- [ ] Your palette-size comparison shows what image quality you gain for the additional storage.
