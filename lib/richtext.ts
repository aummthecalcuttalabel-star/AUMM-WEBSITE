// Shopify "rich text" metafield (JSON) ko simple HTML me badalta hai (care instructions ke liye).

type Node = {
  type: string;
  value?: string;
  bold?: boolean;
  italic?: boolean;
  level?: number;
  listType?: string;
  url?: string;
  children?: Node[];
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function render(n: Node): string {
  const kids = (n.children ?? []).map(render).join("");
  switch (n.type) {
    case "root":
      return kids;
    case "paragraph":
      return `<p>${kids}</p>`;
    case "heading":
      return `<h3>${kids}</h3>`;
    case "list":
      return n.listType === "ordered" ? `<ol>${kids}</ol>` : `<ul>${kids}</ul>`;
    case "list-item":
      return `<li>${kids}</li>`;
    case "link":
      return kids;
    case "text": {
      let t = esc(n.value ?? "");
      if (n.bold) t = `<strong>${t}</strong>`;
      if (n.italic) t = `<em>${t}</em>`;
      return t;
    }
    default:
      return kids;
  }
}

export function metafieldToHtml(
  field: { value: string; type: string } | null
): string | null {
  if (!field?.value) return null;
  if (field.type === "rich_text_field") {
    try {
      return render(JSON.parse(field.value)) || null;
    } catch {
      return null;
    }
  }
  const lines = field.value.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  return lines.length ? lines.map((l) => `<p>${esc(l)}</p>`).join("") : null;
}
