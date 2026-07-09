import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// Mock the Supabase client so the payment service runs against controllable
// stubs instead of a live backend. `getUser` returns no user by default,
// which exercises the localStorage fallback paths.
const { getUserMock } = vi.hoisted(() => ({
  getUserMock: vi.fn().mockResolvedValue({ data: { user: null } }),
}));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { getUser: getUserMock },
  },
}));

import {
  createPayment,
  hasUsedFreeTrial,
  recordFreeTrialUsage,
  resetUsageCount,
} from "./paymentAPI";

describe("paymentAPI", () => {
  beforeEach(() => {
    getUserMock.mockResolvedValue({ data: { user: null } });
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("createPayment", () => {
    it("posts the fixed amount plus a redirect url and returns the response", async () => {
      const payload = {
        payment_url: "https://pay.techrealm.pk/checkout/abc",
        special_reference: "REF-123",
      };
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => payload,
      });
      vi.stubGlobal("fetch", fetchMock);

      const result = await createPayment();

      expect(result).toEqual(payload);
      const [url, options] = fetchMock.mock.calls[0];
      expect(url).toBe("https://pay.techrealm.pk/create-payment");
      const body = JSON.parse(options.body);
      expect(body.amount).toBe(5141);
      expect(body.redirection_url).toContain("/payment-redirect");
    });

    it("throws when payment creation fails", async () => {
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({ ok: false, statusText: "Server Error" })
      );
      await expect(createPayment()).rejects.toThrow(/Server Error/);
    });
  });

  describe("free-trial tracking (anonymous / localStorage fallback)", () => {
    it("reports no free trial used before any generation", async () => {
      expect(await hasUsedFreeTrial()).toBe(false);
    });

    it("increments the usage count and flips the free-trial flag", async () => {
      const count = await recordFreeTrialUsage();
      expect(count).toBe(1);
      expect(localStorage.getItem("usageCount")).toBe("1");
      expect(await hasUsedFreeTrial()).toBe(true);
    });

    it("keeps counting across multiple generations", async () => {
      await recordFreeTrialUsage();
      const second = await recordFreeTrialUsage();
      expect(second).toBe(2);
    });

    it("clears the usage count on reset", async () => {
      await recordFreeTrialUsage();
      await resetUsageCount();
      expect(localStorage.getItem("usageCount")).toBeNull();
      expect(await hasUsedFreeTrial()).toBe(false);
    });
  });
});
