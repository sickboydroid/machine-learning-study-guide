# Explore what word vectors encode

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Build a word-vector explorer that ranks analogies and tests how a targeted edit changes gender associations.

## Setup

Use NumPy and the 50-dimensional vectors in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 2 - Natural Language Processing & Word Embeddings/labs/W2A1/data/glove.6B.50d.txt`. Each row starts with a word followed by its 50 coordinates.

## Tasks

1. **Compare vectors.** Implement cosine similarity and use it to find the closest words to two queries. Verify the calculation with identical, perpendicular, and opposite vectors, and decide how to handle a zero vector.
2. **Complete analogies.** Accept a query in the form “A is to B as C is to ___.” Rank candidate words by how closely the two relationships match. Exclude the query words and show the top five results for one geographic and one grammatical analogy.
3. **Edit associations.** Define a gender direction from one word pair and remove the component along it from two neutral occupation words. Then equalize a gendered pair. The two revised unit vectors must share their component perpendicular to that direction and have opposite projections of equal size along it. Report both components before and after the edits.

## Done when

- You have an analogy ranking and before-and-after measurements for the occupation vectors and gendered pair.
