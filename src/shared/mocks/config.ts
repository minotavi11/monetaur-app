const MOCK_MODES = [
  "ok",
  "slow",
  "error",
  "empty",
  "errorNext",
  "errorSave",
] as const;

type MockMode = (typeof MOCK_MODES)[number];
const raw = process.env.EXPO_PUBLIC_MOCK_MODE;
export const MOCK_MODE: MockMode = MOCK_MODES.includes(raw as MockMode)
  ? (raw as MockMode)
  : "ok";

export const mockDelay = () =>
  new Promise((resolve) =>
    setTimeout(
      resolve,
      MOCK_MODE === "slow" ? 3000 : 400 + Math.random() * 400,
    ),
  );

export const mockFail = () => {
  if (MOCK_MODE === "error") throw new Error("Mock error");
};
