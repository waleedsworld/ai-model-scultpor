import { describe, it, expect } from "vitest";
import {
  ensureHttps,
  saveModel,
  loadCollection,
  saveCollection,
  getSampleModels,
} from "./modelUtils";
import type { ModelGenerationResponse } from "@/services/characterAPI";
import type { Model } from "@/components/ModelGallery";

const sampleModelData: ModelGenerationResponse = {
  model_url: "http://cdn.example.com/model.glb",
  viewer_url: "http://cdn.example.com/viewer",
  color_video: "http://cdn.example.com/video.mp4",
  gaussian_ply: "http://cdn.example.com/scene.ply",
};

describe("ensureHttps", () => {
  it("upgrades an http URL to https", () => {
    expect(ensureHttps("http://example.com/a.png")).toBe(
      "https://example.com/a.png"
    );
  });

  it("leaves an https URL untouched", () => {
    expect(ensureHttps("https://example.com/a.png")).toBe(
      "https://example.com/a.png"
    );
  });

  it("only rewrites the leading protocol, not query params", () => {
    expect(ensureHttps("http://x.com/?next=http://y.com")).toBe(
      "https://x.com/?next=http://y.com"
    );
  });
});

describe("saveModel", () => {
  it("builds a Model with a generated id and https URLs", () => {
    const model = saveModel(
      "Hero",
      "http://cdn.example.com/thumb.png",
      sampleModelData
    );

    expect(model.name).toBe("Hero");
    expect(model.thumbnail).toBe("https://cdn.example.com/thumb.png");
    expect(model.modelUrl).toBe("https://cdn.example.com/model.glb");
    expect(model.viewerUrl).toBe("https://cdn.example.com/viewer");
    expect(model.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
    );
    expect(model.createdAt).toBeInstanceOf(Date);
  });

  it("assigns each saved model a unique id", () => {
    const a = saveModel("A", "http://x/a.png", sampleModelData);
    const b = saveModel("B", "http://x/b.png", sampleModelData);
    expect(a.id).not.toBe(b.id);
  });

  it("falls back to a default name when none is provided", () => {
    const model = saveModel("", "http://x/thumb.png", sampleModelData);
    expect(model.name).toBe("Unnamed Character");
  });
});

describe("collection persistence", () => {
  it("returns an empty array when nothing has been saved", () => {
    expect(loadCollection()).toEqual([]);
  });

  it("round-trips a collection through localStorage, rehydrating Dates", () => {
    const models: Model[] = [
      {
        id: "abc",
        name: "Robo",
        thumbnail: "https://x/robo.png",
        modelUrl: "https://x/robo.glb",
        viewerUrl: "https://x/viewer",
        createdAt: new Date("2024-01-02T03:04:05.000Z"),
      },
    ];

    saveCollection(models);
    const loaded = loadCollection();

    expect(loaded).toHaveLength(1);
    expect(loaded[0].id).toBe("abc");
    expect(loaded[0].name).toBe("Robo");
    expect(loaded[0].createdAt).toBeInstanceOf(Date);
    expect(loaded[0].createdAt.toISOString()).toBe(
      "2024-01-02T03:04:05.000Z"
    );
  });

  it("returns an empty array for corrupt stored JSON without throwing", () => {
    localStorage.setItem("ai-model-creator/collection/v1", "{not json");
    expect(loadCollection()).toEqual([]);
  });
});

describe("getSampleModels", () => {
  it("returns the three demo characters with the expected shape", () => {
    const samples = getSampleModels();
    expect(samples).toHaveLength(3);
    for (const m of samples) {
      expect(m.id).toBeTruthy();
      expect(m.name).toBeTruthy();
      expect(m.thumbnail).toBeTruthy();
      expect(m.createdAt).toBeInstanceOf(Date);
    }
    expect(samples.map((m) => m.name)).toContain("Robo Fighter");
  });
});
