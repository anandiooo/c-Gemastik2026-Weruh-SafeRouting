import { beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("expo-image-picker", () => ({}));
vi.mock("@react-native-async-storage/async-storage", () => ({ default: { getItem: vi.fn(), setItem: vi.fn(), removeItem: vi.fn() } }));

describe("repository source switching", () => {
  let createRepositoryBundle: typeof import("./index").createRepositoryBundle;
  beforeAll(async () => { ({ createRepositoryBundle } = await import("./index")); });
  it("selects mock repositories centrally", () => expect(createRepositoryBundle("mock").mode).toBe("mock"));
  it("selects API boundary without changing consumers", () => expect(createRepositoryBundle("api").mode).toBe("api"));
});
