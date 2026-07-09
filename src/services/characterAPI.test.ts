import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  generateCharacterImage,
  generateCharacterModel,
} from "./characterAPI";

const BASE_URL = "https://character.techrealm.online";

describe("characterAPI", () => {
  beforeEach(() => {
    // Silence the service's console.error noise on the error-path tests.
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("generateCharacterImage", () => {
    it("POSTs the character details and returns the parsed body", async () => {
      const payload = {
        image_url: "https://cdn/img.png",
        local_url: "https://cdn/local.png",
      };
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => payload,
      });
      vi.stubGlobal("fetch", fetchMock);

      const result = await generateCharacterImage(
        "Hero",
        "a brave knight",
        "blue"
      );

      expect(result).toEqual(payload);
      expect(fetchMock).toHaveBeenCalledTimes(1);

      const [url, options] = fetchMock.mock.calls[0];
      expect(url).toBe(`${BASE_URL}/generate/image`);
      expect(options.method).toBe("POST");
      expect(options.headers["Content-Type"]).toBe("application/json");
      expect(JSON.parse(options.body)).toEqual({
        name: "Hero",
        color: "blue",
        description: "a brave knight",
      });
    });

    it("throws when the response is not ok", async () => {
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({ ok: false, statusText: "Bad Request" })
      );

      await expect(
        generateCharacterImage("Hero", "desc", "red")
      ).rejects.toThrow(/Bad Request/);
    });
  });

  describe("generateCharacterModel", () => {
    it("POSTs the image url and returns the parsed model body", async () => {
      const payload = {
        model_url: "https://cdn/model.glb",
        viewer_url: "https://cdn/viewer",
        color_video: "https://cdn/vid.mp4",
        gaussian_ply: "https://cdn/scene.ply",
      };
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => payload,
      });
      vi.stubGlobal("fetch", fetchMock);

      const result = await generateCharacterModel("https://cdn/img.png");

      expect(result).toEqual(payload);
      const [url, options] = fetchMock.mock.calls[0];
      expect(url).toBe(`${BASE_URL}/generate/model`);
      expect(JSON.parse(options.body)).toEqual({
        image_url: "https://cdn/img.png",
      });
    });

    it("propagates network errors from fetch", async () => {
      vi.stubGlobal(
        "fetch",
        vi.fn().mockRejectedValue(new Error("network down"))
      );

      await expect(
        generateCharacterModel("https://cdn/img.png")
      ).rejects.toThrow("network down");
    });
  });
});
