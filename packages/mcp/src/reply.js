export const text = (value) => ({ content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }] });

/** Runs a tool and turns a thrown error into an error the assistant can read and correct. */
export const safely = (run) => async (args) => {
  try {
    return text(await run(args));
  } catch (error) {
    return { ...text(error instanceof Error ? error.message : String(error)), isError: true };
  }
};
