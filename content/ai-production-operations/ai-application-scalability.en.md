A support assistant responds quickly for one employee but slows down when a shift starts and many people request ticket summaries at once. Scaling begins by identifying what fills up first. This lesson shows how to distinguish waiting from actual processing and pick an intervention that addresses the bottleneck.

## Measure waiting and processing separately

Record when each request arrived, when processing started, and when the summary finished. Keep retrieval time and model time separate where possible. Watch queue depth and the 95th percentile of response time, or P95: roughly 95% of requests complete at or below that time. A flat average can hide a growing wait for slower requests. Compare the same representative mix of short and long synthetic tickets before and after a change.

If work starts quickly but model time increases on long responses, first check how much the model generates. For a short shift handoff, a shorter response may still meet the need. If processing is stable but the queue is growing while workers are busy, the service cannot keep up with that arrival rate. Extra capacity can help if the bottleneck is worker capacity rather than a shared provider quota or upstream retrieval service.

## Match the intervention to the queue

When the workload is varied, keep interactive summaries separate from background jobs that can wait. Batch background processing only if it fits the turnaround requirement; a batch may improve throughput while adding time before an individual result. Cache repeated work only where authorization and freshness allow it. Reusing a document version or a prompt prefix is different from reusing a private ticket answer. The [latency optimization guide](https://developers.openai.com/api/docs/guides/latency-optimization) describes other ways to reduce work per request.

If workers are the limit, a load balancer can distribute requests across replicas. Replica scaling serves more concurrent requests; model parallelism splits one model across devices, for example when its weights do not fit on one accelerator. If you self-host, a serving engine such as [vLLM](https://docs.vllm.ai/) can batch requests while they progress. Measure rather than assuming either distribution or batching improves P95.

## Decide what happens at capacity

Cap the interactive queue, apply deadlines, and stop work on cancellation when your dependencies support it. A clear busy response is better than leaving an employee waiting indefinitely. As an exercise, imagine processing remains at two seconds but P95 reaches ten seconds during arrivals. Instrument queue wait before changing models; the missing time might be before processing even starts.

## Key takeaways

- Measure where time goes under representative concurrent load.
- Reduce, defer, or distribute the work according to the actual bottleneck.
- Bound queues and define what users see when capacity runs out.
