import assert from "node:assert/strict";
import test from "node:test";

import { MODEL_BY_SLUG } from "../src/model-registry.mjs";
import {
  curatedModelBlockReason,
  curatedModelProviderId,
} from "../src/opencode-curation.mjs";

const EXPECTED = [
  {
    slug: "commandcode/deepseek-v4.1-flash-fast",
    provider: "commandcode",
    upstreamModel: "deepseek/deepseek-v4.1-flash-fast",
    displayName: "DeepSeek V4.1 Flash Fast (Command Code)",
    inputModalities: ["text", "image"],
    requestProfile: "auto-tool-choice",
  },
  {
    slug: "commandcode/kimi-k3.1-pro",
    provider: "commandcode",
    upstreamModel: "moonshotai/Kimi-K3.1-Pro",
    displayName: "Kimi K3.1 Pro (Command Code)",
    inputModalities: ["text", "image"],
    efforts: ["low", "medium", "high", "xhigh", "max"],
  },
  {
    slug: "commandcode/muse-ember",
    provider: "commandcode",
    upstreamModel: "meta/muse-ember",
    displayName: "Muse Ember (Command Code)",
    inputModalities: ["text", "image"],
    efforts: ["low", "medium", "high", "xhigh", "max"],
    requestProfile: "auto-tool-choice",
  },
  {
    slug: "commandcode/glm-5.4",
    provider: "commandcode",
    upstreamModel: "zai-org/GLM-5.4",
    displayName: "GLM 5.4 (Command Code)",
    inputModalities: ["text", "image"],
    efforts: ["low", "medium", "high", "xhigh", "max"],
  },
  {
    slug: "commandcode/inkling-2-mini",
    provider: "commandcode",
    upstreamModel: "thinkingmachines/inkling-2-mini",
    displayName: "Inkling 2 Mini (Command Code)",
    inputModalities: ["text", "image"],
    efforts: ["low", "medium", "high", "xhigh", "max"],
  },
  {
    slug: "commandcode/ergo-1.0",
    provider: "commandcode",
    upstreamModel: "amazon/ergo-1.0",
    displayName: "Amazon Ergo 1.0 (Command Code)",
    inputModalities: ["text"],
    efforts: ["low", "medium", "high", "xhigh", "max"],
  },
  {
    slug: "commandcode-messages/claude-haiku-5.5",
    provider: "commandcode-messages",
    upstreamModel: "claude-haiku-5-5",
    displayName: "Claude Haiku 5.5 (Command Code)",
    inputModalities: ["text", "image"],
    efforts: ["low", "medium", "high", "xhigh", "max"],
    requestProfile: "anthropic-reasoning",
  },
];

test("Command Code flagship and Messages models are registered with verified capabilities", () => {
  for (const spec of EXPECTED) {
    const model = MODEL_BY_SLUG.get(spec.slug);
    assert.ok(model, `${spec.slug} must be registered`);
    assert.equal(model.provider, spec.provider, spec.slug);
    assert.equal(model.upstreamModel, spec.upstreamModel, spec.slug);
    assert.equal(model.displayName, spec.displayName, spec.slug);
    assert.deepEqual(model.inputModalities, spec.inputModalities, spec.slug);
    if (spec.requestProfile) {
      assert.equal(model.requestProfile, spec.requestProfile, spec.slug);
    }
    if (spec.efforts) {
      assert.deepEqual(
        model.reasoningLevels.map((level) => level.effort),
        spec.efforts,
        spec.slug,
      );
    }
  }
});

test("Command Code curation routes all verified upstream IDs to their exact endpoints", () => {
  for (const spec of EXPECTED) {
    assert.equal(curatedModelBlockReason("commandcode", spec.upstreamModel), undefined, spec.upstreamModel);
    assert.equal(
      curatedModelProviderId("commandcode", spec.upstreamModel),
      spec.provider,
      spec.upstreamModel,
    );
  }
});
