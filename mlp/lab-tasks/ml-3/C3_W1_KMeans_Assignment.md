# Compress a photo with K-means

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Write K-means from scratch and make a smaller color palette for a photo.

## Setup

Use NumPy and Matplotlib. Load `data/ex7_X.npy` and `bird_small.png` from `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 1/Week 1 Programming Assignment/k-means/`. Use the three marked starting centers in the figure when clustering the point data.

![Two-dimensional input points with the three initial centers marked at (3, 3), (6, 2), and (8, 5).](../figures/ml-kmeans-start.png)

## Tasks

1. **Write the clustering operations.** Write one function that returns the nearest center index for each point by Euclidean distance. Write another that returns the mean of the points assigned to each cluster. Test both on a small example and define what happens when a cluster is empty.
2. **Cluster the point data.** Run once from the given centers and three more times from randomly selected data points. Use up to ten iterations per run. Plot where the centers move and compare the final sum of squared distances from points to their assigned centers.
3. **Build color palettes.** Treat each RGB pixel as an observation and reconstruct the photo with 4, 16, and 32 colors. Show each version next to the original and compare mean squared pixel error and theoretical packed size. Count 8 bits per stored RGB channel and include one fixed-width color index per pixel in the palette versions.

## Done when

- Your implementation passes the small tests and the image comparison shows the cost in size and quality of each palette.

## Optional challenge

Add five points far beyond the right edge of the two-dimensional input plot. Run K-means from the original starting centers and redraw their paths. Which center changes the most?
