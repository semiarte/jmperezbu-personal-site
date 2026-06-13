import yaml from "js-yaml";

export function parseYamlFile(content: string): Record<string, unknown> {
  try {
    return yaml.load(content) as Record<string, unknown>;
  } catch (error) {
    console.error("Error parsing YAML:", error);
    return {};
  }
}
