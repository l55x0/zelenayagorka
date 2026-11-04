import { describe, expect, it } from "vitest";
import { MAX_BODY_BYTES, isApplicationJson, readJsonBody } from "@/lib/request-body";

const REQUEST_URL = "http://localhost/api/booking";

function makeRequest(body: string | null, requestHeaders: Record<string, string> = {}): Request {
  return new Request(REQUEST_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...requestHeaders,
    },
    body: body ?? undefined,
  });
}

describe("request-body", () => {
  it("accepts application/json", () => {
    expect(
      isApplicationJson(
        new Request(REQUEST_URL, {
          headers: {
            "content-type": "application/json",
          },
        }),
      ),
    ).toBe(true);
  });

  it("accepts application/json with charset", () => {
    expect(
      isApplicationJson(
        new Request(REQUEST_URL, {
          headers: {
            "content-type": "application/json; charset=utf-8",
          },
        }),
      ),
    ).toBe(true);
  });

  it("rejects non-JSON content type", () => {
    expect(
      isApplicationJson(
        new Request(REQUEST_URL, {
          headers: {
            "content-type": "text/plain",
          },
        }),
      ),
    ).toBe(false);
  });

  it("reads valid JSON", async () => {
    const result = await readJsonBody(makeRequest('{"ok":true}'));

    expect(result).toEqual({
      ok: true,
      value: { ok: true },
    });
  });

  it("rejects unsupported media type", async () => {
    const result = await readJsonBody(
      makeRequest("{}", {
        "content-type": "text/plain",
      }),
    );

    expect(result).toEqual({
      ok: false,
      error: "unsupported_media_type",
    });
  });

  it("rejects payload larger than 64 KB", async () => {
    const result = await readJsonBody(makeRequest("a".repeat(MAX_BODY_BYTES + 1)));

    expect(result).toEqual({
      ok: false,
      error: "payload_too_large",
    });
  });

  it("rejects invalid JSON", async () => {
    const result = await readJsonBody(makeRequest("not-json"));

    expect(result).toEqual({
      ok: false,
      error: "invalid_json",
    });
  });

  it("rejects empty body", async () => {
    const result = await readJsonBody(makeRequest(""));

    expect(result).toEqual({
      ok: false,
      error: "invalid_json",
    });
  });

  it("rejects missing body", async () => {
    const result = await readJsonBody(makeRequest(null));

    expect(result).toEqual({
      ok: false,
      error: "invalid_json",
    });
  });
});
