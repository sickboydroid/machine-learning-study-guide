# Compress a photo with K-means

Write K-means from scratch and make a smaller color palette for a photo.

## Setup

Use NumPy and Matplotlib. Load `data/ex7_X.npy` and `bird_small.png` from `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 1/Week 1 Programming Assignment/k-means/`. For the point data, start with centers (3, 3), (6, 2), and (8, 5).

![Two-dimensional input points with the three initial centers marked at (3, 3), (6, 2), and (8, 5).](../figures/ml-kmeans-start.png)

## Tasks

1. **Write the clustering operations.** Return one closest center per point, then calculate each center from its assigned points. Test both operations on a small example and define how you handle an empty cluster.
2. **Cluster the point data.** Run your implementation from the given centers and from several random starts. Plot where the centers move and compare the final total squared distances.
3. **Build color palettes.** Treat each RGB pixel as an observation and reconstruct the photo with 4, 16, and 32 colors. Show the versions side by side and compare their reconstruction error and theoretical packed size, including each palette.

## Done when

- Your implementation passes the small tests and the image comparison shows the cost in size and quality of each palette.

## Optional challenge

Add five points far beyond the right edge of the two-dimensional input plot. Run K-means from the original starting centers and redraw their paths. Which center changes the most?
