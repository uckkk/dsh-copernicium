import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "鎶元素";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "element_info",
    description: "返回元素 Copernicium（鎶，Cn）的原子序数、原子量与类别。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Copernicium（鎶）", symbol: "Cn", atomic_number: 112, atomic_mass: 285, category: "过渡金属" } }))(args),
  }));
}

export { apply, inject, name };
