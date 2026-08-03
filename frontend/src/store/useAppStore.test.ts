import { describe, expect, it, vi } from "vitest";

vi.mock("@react-native-async-storage/async-storage", () => ({ default: { getItem: vi.fn(), setItem: vi.fn(), removeItem: vi.fn() } }));

describe("persistence migration", () => {
  it("migrates legacy alert state and creates new persisted defaults", async () => {
    const { migratePersistedState } = await import("./useAppStore");
    const migrated = migratePersistedState({ alerts: [{ id: "read", read: true }, { id: "unread", read: false }] }, 1) as { alertReadIds: string[]; submittedReports: unknown[]; notificationSettings: { masterEnabled: boolean } };
    expect(migrated.alertReadIds).toEqual(["read"]);
    expect(migrated.submittedReports.length).toBeGreaterThan(0);
    expect(migrated.notificationSettings.masterEnabled).toBe(true);
  });
});
