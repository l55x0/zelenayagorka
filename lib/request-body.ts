export const MAX_BODY_BYTES = 64 * 1024;

export type JsonBodyErrorCode = "unsupported_media_type" | "payload_too_large" | "invalid_json";

export type JsonBodyResult =
  | {
      ok: true;
      value: unknown;
    }
  | {
      ok: false;
      error: JsonBodyErrorCode;
    };

export function isApplicationJson(request: Pick<Request, "headers">): boolean {
  const contentType = request.headers.get("content-type")?.toLowerCase().trim() ?? "";
  const [mime] = contentType.split(";");

  return mime.trim() === "application/json";
}

export async function readJsonBody(
  request: Request,
  maxBytes: number = MAX_BODY_BYTES,
): Promise<JsonBodyResult> {
  if (!isApplicationJson(request)) {
    return {
      ok: false,
      error: "unsupported_media_type",
    };
  }

  const contentLengthHeader = request.headers.get("content-length");

  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);

    if (Number.isFinite(contentLength) && contentLength > maxBytes) {
      if (request.body) {
        await request.body.cancel().catch(() => {
          /* Best-effort body cancellation. */
        });
      }

      return {
        ok: false,
        error: "payload_too_large",
      };
    }
  }

  if (!request.body) {
    return {
      ok: false,
      error: "invalid_json",
    };
  }

  const reader = (request.body as ReadableStream<Uint8Array>).getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      if (!value) {
        continue;
      }

      received += value.byteLength;

      if (received > maxBytes) {
        await reader.cancel().catch(() => {
          /* Best-effort reader cancellation. */
        });

        return {
          ok: false,
          error: "payload_too_large",
        };
      }

      chunks.push(value.slice());
    }
  } catch {
    return {
      ok: false,
      error: "invalid_json",
    };
  } finally {
    try {
      reader.releaseLock();
    } catch {
      /* Release lock is best-effort after cancel/read errors. */
    }
  }

  if (received === 0) {
    return {
      ok: false,
      error: "invalid_json",
    };
  }

  const buffer = new Uint8Array(received);
  let offset = 0;

  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let text: string;

  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(buffer);
  } catch {
    return {
      ok: false,
      error: "invalid_json",
    };
  }

  if (text.trim().length === 0) {
    return {
      ok: false,
      error: "invalid_json",
    };
  }

  try {
    return {
      ok: true,
      value: JSON.parse(text),
    };
  } catch {
    return {
      ok: false,
      error: "invalid_json",
    };
  }
}
