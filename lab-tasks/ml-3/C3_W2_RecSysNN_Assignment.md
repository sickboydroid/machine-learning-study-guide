# Recommend movies from profiles and learned embeddings

Build a two-tower recommender that predicts a viewer's rating and retrieves similar movies.

## Setup

Use NumPy, Pandas, scikit-learn, and TensorFlow. In `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 2/Week 2 Programming Assignment/Deep Learning Recommender Systems/data/` use these prepared files.

| Files | Contents |
| --- | --- |
| `content_user_train.csv`, `content_item_train.csv`, `content_y_train.csv` | Aligned, headerless viewer features, movie features, and target ratings |
| `content_user_train_header.txt`, `content_item_train_header.txt` | Column names for the feature matrices |
| `content_item_vecs.csv`, `content_movie_list.csv` | Headerless catalog features in the item schema, with a separate movie-ID-to-title-and-genres table |
| `content_top10_df.csv`, `content_bygenre_df.csv` | Catalog summaries for inspecting popular titles and genres |

## Tasks

### Learn the rating model

- [ ] Inspect the catalog summaries, the feature ranges, and several matching training rows. Split by a single set of row indices so that viewer, movie, and target rows stay aligned. Track the raw identifiers separately from the training features.
- [ ] Use the viewer's 14 genre values and the movie's year, average rating, and genre indicators. Fit the input and target scalers on training observations only. Document that the bundled profiles and averages are precomputed and what that limits about row-level holdout claims.
- [ ] Build separate user and movie towers, each with ReLU layers of widths 256 and 128 and a 32-dimensional linear embedding. Normalize the embeddings to unit length and use a dot product to score each pair. Train the joint model with MSE and Adam, then evaluate held-out predictions on the original rating scale.
- [ ] Compare against a training mean baseline and include a table of actual and predicted ratings for held-out pairs. Check that each tower handles a batch and that pairwise predictions have one score per row.

### Recommend and retrieve

- [ ] Create a new viewer profile that rates adventure and fantasy at 5, with zero entries for the other genres. Recommend ten catalog titles. Repeat with substantially different genre preferences and see whether the ranking changes.
- [ ] Choose an existing viewer with several observed ratings. Compare recommended titles against known ratings and list the top unrated titles separately from the evaluation examples.
- [ ] Implement squared Euclidean distance for two embeddings and test symmetry, self-distance, and a small manual fixture. Embed the full movie catalog, compute distances, and report the nearest distinct title for at least ten movies. Compare their genres and inspect one surprising match.

## Done when

- [ ] The model's rating scale, feature schema, and embedding shape are consistent between training and catalog scoring.
- [ ] You can produce distinct recommendations for two profiles and a nearest-neighbor table that excludes self-matches.
