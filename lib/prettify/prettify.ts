export type PrettifyOptions = {
    indent?: number;        // spaces for indentation
    maxDepth?: number;      // max object depth
    color?: boolean;        // enable ANSI colors (for Node logs)
  };
  
  export default function Prettify(
    value: unknown,
    options: PrettifyOptions = {}
  ): string {
    const {
      indent = 2,
      maxDepth = 10,
      color = false,
    } = options;
  
    try {
      return formatValue(value, 0);
  
    } catch (err) {
      return `Error prettifying value: ${(err as Error).message}`;
    }
  
    function formatValue(val: unknown, depth: number): string {
      // stop deep recursion
      if (depth > maxDepth) return "...";
  
      if (val === null) return "null";
      if (val === undefined) return "undefined";
  
      const type = typeof val;
  
      // primitives
      if (type === "string") return `"${val}"`;
      if (type === "number" || type === "boolean") return String(val);
  
      // Dates
      if (val instanceof Date) return `Date(${val.toISOString()})`;
  
      // Errors
      if (val instanceof Error) {
        return `Error: ${val.message}\n${val.stack}`;
      }
  
      // Arrays
      if (Array.isArray(val)) {
        const items = val
          .map((v) => indentText(formatValue(v, depth + 1), indent))
          .join(",\n");
        return `[\n${items}\n]`;
      }
  
      // Objects
      if (type === "object") {
        const entries = Object.entries(val)
          .map(([key, v]) => {
            return `${" ".repeat(indent)}${key}: ${formatValue(v, depth + 1)}`;
          })
          .join("\n");
  
        return `{\n${entries}\n}`;
      }
  
      return String(val); // fallback
    }
  
    function indentText(text: string, spaces: number) {
      return " ".repeat(spaces) + text;
    }
  }
  