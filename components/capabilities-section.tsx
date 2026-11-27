import { Section } from "@/components/section";

const skillGroups = [
  { label: "Languages", items: ["Python", "SQL", "C/C++"] },
  { label: "ML & AI", items: ["PyTorch", "Hugging Face", "vLLM", "NVIDIA Triton", "ONNX Runtime", "Azure OpenAI", "Vector search", "Reranking"] },
  { label: "Frameworks & data", items: ["FastAPI", "Django", "Celery", "Milvus", "Elasticsearch", "PostgreSQL", "MySQL", "Redis", "LangChain"] },
  { label: "Infrastructure", items: ["Kubernetes", "Docker", "KEDA", "AWS (EC2, S3, SQS)", "Prometheus", "Grafana", "CI/CD", "gRPC"] },
];

export function CapabilitiesSection() {
  return (
    <Section id="capabilities" title="Skills" tone="base">
      <p className="mb-6 text-sm text-muted-foreground">Scroll each row to explore the tools I work with.</p>
      <div className="space-y-6">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-3 font-mono text-xs tracking-wide text-saffron">{group.label}</h3>
            <div role="region" aria-label={`${group.label} skills, scroll horizontally`} tabIndex={0} className="overflow-x-auto rounded-md pb-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron">
              <ul className="flex w-max gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-border bg-card px-4 py-2 text-sm whitespace-nowrap text-foreground">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
