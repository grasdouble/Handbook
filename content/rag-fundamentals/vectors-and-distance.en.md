The support assistant compares a question about a replaced phone with passages from sign-in guides. Search returns “near” candidates, but what does near mean? This lesson defines vectors and distance metrics, works through a small example with exact arithmetic, and explains when vector similarity is useful compared with lexical search.

## From text to vectors

An embedding model turns text into a **vector**, an ordered list of numbers. A query and each candidate passage are mapped into the same space so a search system can compare them. Real text embeddings usually have many dimensions; the [OpenAI guide](https://platform.openai.com/docs/guides/embeddings) introduces them as numerical representations useful for measuring relatedness. A vector is not a human-readable summary, and its coordinates do not carry simple labels such as “sign-in” or “date.”

To understand the arithmetic, use tiny, made-up two-dimensional vectors—not actual model outputs. Let the query be **q = (1, 1)**. Candidate A is **a = (2, 1)**, and candidate B is **b = (2, 2)**. These toy values make the calculations visible; real embeddings are much larger and learned from a model.

## “Near” depends on the metric

Cosine similarity compares direction. For q and a, the dot product is **1×2 + 1×1 = 3**; their lengths are **√2** and **√5**, so cosine similarity is **3/(√2×√5) = 3/√10 ≈ 0.949**. For q and b, the dot product is **4**, and the lengths are **√2** and **√8**, so cosine similarity is **4/(√2×√8) = 1**. Cosine therefore ranks b closer by direction.

Euclidean distance instead measures straight-line separation. The distance from q to a is **√((1−2)²+(1−1)²) = 1**. The distance from q to b is **√((1−2)²+(1−2)²) = √2 ≈ 1.414**. Lower distance is closer, so Euclidean ranks a closer. The ranking differs because cosine ignores vector length while Euclidean includes it. These scores illustrate metrics, not how a support query will rank in a real embedding model.

The [Google ML reference](https://developers.google.com/machine-learning/clustering/dnn-clustering/supervised-similarity) also explains dot product, which reflects both direction and length. Some systems use normalized vectors with inner product to compute cosine-like rankings; [FAISS metric documentation](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances) describes this relationship. Real search systems expose the chosen metric as part of nearest-neighbor retrieval; the [Elastic dense-vector guide](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/dense-vector) describes k-nearest-neighbor search by a configured similarity metric. Follow the metric expected by the embedding model and search index rather than mixing incompatible assumptions.

## Choose a search method for the question

Vector similarity can help when “I lost my authenticator” and “I changed phones” should find the same approved recovery guide. Lexical search is often better for an exact synthetic ticket ID such as `SUP-2048`, a policy code, a quoted line, or a version string. A hybrid system can combine both. Whichever method supplies candidates, verify the passage’s date, access scope, and support for the answer; closeness is not truth. For consequential account changes, a human confirms the action.

## Key takeaways

- Vectors make text comparable; a metric defines what counts as near.
- Cosine and Euclidean distance can rank candidates differently.
- Use vector search for paraphrases, lexical search for exact tokens, and verify sources either way.
