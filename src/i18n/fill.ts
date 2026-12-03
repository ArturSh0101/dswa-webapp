/** Replace {placeholders} in a string: fill("Hi {name}", {name: "Ani"}) -> "Hi Ani". */
export const fill = (text: string, values: Record<string, string | number>) =>
    text.replace(/\{(\w+)\}/g, (_, key) => (key in values ? String(values[key]) : `{${key}}`));
